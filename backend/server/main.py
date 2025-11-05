from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
from typing import Optional, List
import httpx
import os
from datetime import datetime, timedelta
import jwt
import hashlib
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="KYC & AML Platform API")
security = HTTPBearer()

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Your React app URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Environment Variables
MAMOPAY_API_KEY = os.getenv("MAMOPAY_API_KEY")
MAMOPAY_BASE_URL = os.getenv("MAMOPAY_BASE_URL", "https://sandbox.dev.business.mamopay.com/manage_api/v1")
JWT_SECRET = os.getenv("JWT_SECRET", "your-secret-key-change-this")
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

# Models
class UserSubscription(BaseModel):
    plan: str  # 'free', 'pro', 'premium'
    start_date: datetime
    end_date: Optional[datetime]
    status: str  # 'active', 'cancelled', 'expired'

class PaymentRequest(BaseModel):
    plan: str
    amount: float
    currency: str = "AED"
    user_email: EmailStr
    return_url: str

class PaymentResponse(BaseModel):
    payment_url: str
    payment_link_id: str
    amount: float

class AddonPaymentRequest(BaseModel):
    addon_type: str  # 'goaml', 'aml_policy', 'aml_inspection'
    user_plan: str
    user_email: EmailStr
    return_url: str

class WebhookPayload(BaseModel):
    payment_link_id: str
    transaction_id: str
    status: str
    amount: float
    created_at: str

# In-memory storage (replace with database in production)
users_db = {}
subscriptions_db = {}

# Helper Functions
def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Verify JWT token"""
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired"
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )

async def create_mamopay_payment_link(
    title: str,
    amount: float,
    return_url: str,
    currency: str = "AED",
    metadata: dict = None
) -> dict:
    """Create a payment link using MamoPay API"""
    
    if not MAMOPAY_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="MamoPay API key not configured"
        )
    
    headers = {
        "Authorization": f"Bearer {MAMOPAY_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "title": title,
        "amount": amount,
        "currency": currency,
        "return_url": return_url,
        "failure_return_url": return_url + "?status=failed",
        "enable_message": True,
        "enable_tips": False,
        "enable_customer_details": True,
        "enable_quantity": False,
        "enable_qr_code": True,
        "link_type": "inline",
        "capacity": 1  # Single use
    }
    
    if metadata:
        payload["metadata"] = metadata
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                f"{MAMOPAY_BASE_URL}/links",
                json=payload,
                headers=headers,
                timeout=30.0
            )
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            raise HTTPException(
                status_code=e.response.status_code,
                detail=f"MamoPay API error: {e.response.text}"
            )
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Payment link creation failed: {str(e)}"
            )

# Routes
@app.get("/")
async def root():
    return {
        "message": "KYC & AML Platform API",
        "version": "1.0.0",
        "status": "active"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat()
    }

@app.post("/api/payments/create-subscription", response_model=PaymentResponse)
async def create_subscription_payment(
    payment_request: PaymentRequest,
    user: dict = Depends(verify_token)
):
    """Create a payment link for subscription"""
    
    # Validate plan and amount
    valid_plans = {
        "pro": 599.0,
        "premium": 999.0
    }
    
    if payment_request.plan not in valid_plans:
        raise HTTPException(
            status_code=400,
            detail="Invalid subscription plan"
        )
    
    expected_amount = valid_plans[payment_request.plan]
    if abs(payment_request.amount - expected_amount) > 0.01:
        raise HTTPException(
            status_code=400,
            detail="Invalid amount for selected plan"
        )
    
    # Create payment link
    title = f"{payment_request.plan.capitalize()} Plan Subscription"
    metadata = {
        "type": "subscription",
        "plan": payment_request.plan,
        "user_email": payment_request.user_email,
        "user_id": user.get("sub")
    }
    
    result = await create_mamopay_payment_link(
        title=title,
        amount=payment_request.amount,
        return_url=payment_request.return_url,
        currency=payment_request.currency,
        metadata=metadata
    )
    
    return PaymentResponse(
        payment_url=result["payment_url"],
        payment_link_id=result["id"],
        amount=payment_request.amount
    )

@app.post("/api/payments/create-addon", response_model=PaymentResponse)
async def create_addon_payment(
    addon_request: AddonPaymentRequest,
    user: dict = Depends(verify_token)
):
    """Create a payment link for add-on services"""
    
    # Define addon pricing based on user plan
    addon_pricing = {
        "goaml": {
            "free": 499.0,
            "pro": 299.0,
            "premium": 199.0
        },
        "aml_policy": {
            "free": 2499.0,
            "pro": 1999.0,
            "premium": 1499.0
        },
        "aml_inspection": {
            "custom": True
        }
    }
    
    addon_type = addon_request.addon_type
    user_plan = addon_request.user_plan
    
    if addon_type not in addon_pricing:
        raise HTTPException(
            status_code=400,
            detail="Invalid addon type"
        )
    
    addon_info = addon_pricing[addon_type]
    
    if addon_info.get("custom"):
        raise HTTPException(
            status_code=400,
            detail="This service requires custom pricing. Please contact support."
        )
    
    if user_plan not in addon_info:
        raise HTTPException(
            status_code=400,
            detail="Invalid user plan"
        )
    
    amount = addon_info[user_plan]
    
    # Create payment link
    addon_titles = {
        "goaml": "GoAML Registration Service",
        "aml_policy": "AML Policy Framework Service",
        "aml_inspection": "AML Inspection Support Service"
    }
    
    title = addon_titles.get(addon_type, "Add-on Service")
    metadata = {
        "type": "addon",
        "addon_type": addon_type,
        "user_plan": user_plan,
        "user_email": addon_request.user_email,
        "user_id": user.get("sub")
    }
    
    result = await create_mamopay_payment_link(
        title=title,
        amount=amount,
        return_url=addon_request.return_url,
        currency="AED",
        metadata=metadata
    )
    
    return PaymentResponse(
        payment_url=result["payment_url"],
        payment_link_id=result["id"],
        amount=amount
    )

@app.post("/api/webhooks/mamopay")
async def mamopay_webhook(webhook_data: dict):
    """Handle MamoPay webhook notifications"""
    
    # Verify webhook authenticity (implement signature verification)
    # For now, we'll process the webhook data
    
    try:
        payment_link_id = webhook_data.get("payment_link_id")
        transaction_id = webhook_data.get("transaction_id")
        status = webhook_data.get("status")
        amount = webhook_data.get("amount")
        
        if status == "captured":
            # Payment successful - activate subscription or addon
            # Update database with subscription details
            print(f"Payment successful: {transaction_id}")
            
            # Here you would:
            # 1. Update user subscription in database
            # 2. Send confirmation email
            # 3. Activate features
            
        elif status == "failed":
            # Payment failed - notify user
            print(f"Payment failed: {transaction_id}")
        
        return {"status": "webhook_processed"}
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Webhook processing failed: {str(e)}"
        )

@app.get("/api/user/subscription")
async def get_user_subscription(user: dict = Depends(verify_token)):
    """Get current user subscription details"""
    
    user_id = user.get("sub")
    subscription = subscriptions_db.get(user_id)
    
    if not subscription:
        return {
            "plan": "free",
            "status": "active",
            "features": {
                "kyc_forms": 4,
                "risk_assessments": 2,
                "cra_forms": 1,
                "customer_management": "locked"
            }
        }
    
    return subscription

@app.get("/api/pricing/plans")
async def get_pricing_plans():
    """Get all pricing plans"""
    return {
        "plans": [
            {
                "name": "Free Plan",
                "price": 0,
                "period": "month",
                "features": [
                    "KYC Forms: 4 times/year",
                    "Risk Assessment: 2 times/year",
                    "CRA Forms: 1 time/year",
                    "Customer Management: Locked",
                    "Standard email support"
                ]
            },
            {
                "name": "Pro Plan",
                "price": 599,
                "period": "month",
                "original_price": 1000,
                "savings": 40,
                "features": [
                    "KYC Forms: 10 times/month",
                    "Risk Assessment: 10 times/month",
                    "CRA Forms: 5 times/month",
                    "Customer Management: Limited",
                    "Priority email & phone support",
                    "Advanced reporting features"
                ]
            },
            {
                "name": "Premium Plan",
                "price": 999,
                "period": "month",
                "original_price": 3000,
                "savings": 67,
                "features": [
                    "KYC Forms: Unlimited",
                    "Risk Assessment: Unlimited",
                    "CRA Reports: Unlimited",
                    "Customer Management: Unlimited",
                    "Dedicated account manager",
                    "SAR/STR Reporting",
                    "AML Training Certificate"
                ]
            }
        ],
        "addons": [
            {
                "name": "GoAML Registration",
                "pricing": {
                    "free": 499,
                    "pro": 299,
                    "premium": 199
                }
            },
            {
                "name": "AML Policy Framework",
                "pricing": {
                    "free": 2499,
                    "pro": 1999,
                    "premium": 1499
                }
            },
            {
                "name": "AML Inspection Support",
                "pricing": {
                    "custom": True
                }
            }
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)