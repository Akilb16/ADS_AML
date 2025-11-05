from sqlalchemy import Column, String, Integer, Float, DateTime, Boolean, JSON, ForeignKey, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime, timedelta
import enum

Base = declarative_base()

class SubscriptionPlanEnum(str, enum.Enum):
    FREE = "free"
    PRO = "pro"
    PREMIUM = "premium"

class SubscriptionStatusEnum(str, enum.Enum):
    ACTIVE = "active"
    CANCELLED = "cancelled"
    EXPIRED = "expired"
    PENDING = "pending"

class PaymentStatusEnum(str, enum.Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    REFUNDED = "refunded"

class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True)  # Supabase user ID
    email = Column(String, unique=True, nullable=False, index=True)
    full_name = Column(String)
    phone = Column(String)
    company_name = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login = Column(DateTime)
    is_active = Column(Boolean, default=True)
    
    # Relationships
    subscriptions = relationship("Subscription", back_populates="user")
    payments = relationship("Payment", back_populates="user")
    usage_logs = relationship("UsageLog", back_populates="user")
    
    def __repr__(self):
        return f"<User(id={self.id}, email={self.email})>"

class Subscription(Base):
    __tablename__ = "subscriptions"
    
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    plan = Column(Enum(SubscriptionPlanEnum), nullable=False)
    status = Column(Enum(SubscriptionStatusEnum), default=SubscriptionStatusEnum.ACTIVE)
    start_date = Column(DateTime, nullable=False)
    end_date = Column(DateTime)
    auto_renew = Column(Boolean, default=True)
    cancelled_at = Column(DateTime)
    cancellation_reason = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Usage limits
    kyc_limit = Column(Integer)
    kyc_used = Column(Integer, default=0)
    risk_limit = Column(Integer)
    risk_used = Column(Integer, default=0)
    cra_limit = Column(Integer)
    cra_used = Column(Integer, default=0)
    
    # Metadata
    extra_metadata = Column("metadata", JSON)
    
    # Relationships
    user = relationship("User", back_populates="subscriptions")
    
    def __repr__(self):
        return f"<Subscription(id={self.id}, plan={self.plan}, status={self.status})>"
    
    def can_use_feature(self, feature_type: str) -> bool:
        """Check if user can use a specific feature"""
        if self.status != SubscriptionStatusEnum.ACTIVE:
            return False
        
        if self.plan == SubscriptionPlanEnum.PREMIUM:
            return True  # Unlimited for premium
        
        if feature_type == "kyc":
            return self.kyc_limit is None or self.kyc_used < self.kyc_limit
        elif feature_type == "risk":
            return self.risk_limit is None or self.risk_used < self.risk_limit
        elif feature_type == "cra":
            return self.cra_limit is None or self.cra_used < self.cra_limit
        
        return False
    
    def increment_usage(self, feature_type: str):
        """Increment usage counter for a feature"""
        if feature_type == "kyc":
            self.kyc_used += 1
        elif feature_type == "risk":
            self.risk_used += 1
        elif feature_type == "cra":
            self.cra_used += 1

class Payment(Base):
    __tablename__ = "payments"
    
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    
    # Payment details
    amount = Column(Float, nullable=False)
    currency = Column(String, default="AED")
    status = Column(Enum(PaymentStatusEnum), default=PaymentStatusEnum.PENDING)
    
    # MamoPay details
    payment_link_id = Column(String, unique=True, index=True)
    transaction_id = Column(String, unique=True, index=True)
    payment_url = Column(String)
    
    # Payment metadata
    payment_type = Column(String)  # 'subscription' or 'addon'
    plan_or_addon = Column(String)  # 'pro', 'premium', 'goaml', etc.
    extra_metadata = Column("metadata", JSON)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime)
    failed_at = Column(DateTime)
    refunded_at = Column(DateTime)
    
    # Failure details
    failure_reason = Column(String)
    failure_code = Column(String)
    
    # Relationships
    user = relationship("User", back_populates="payments")
    
    def __repr__(self):
        return f"<Payment(id={self.id}, amount={self.amount}, status={self.status})>"

class UsageLog(Base):
    __tablename__ = "usage_logs"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    
    # Usage details
    feature_type = Column(String, nullable=False)  # 'kyc', 'risk', 'cra'
    feature_category = Column(String)  # 'individual', 'corporate', 'pms', 'realestate'
    submission_id = Column(String)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Metadata
    extra_metadata = Column("metadata", JSON)
    
    # Relationships
    user = relationship("User", back_populates="usage_logs")
    
    def __repr__(self):
        return f"<UsageLog(id={self.id}, type={self.feature_type})>"

class Addon(Base):
    __tablename__ = "addons"
    
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    
    # Addon details
    addon_type = Column(String, nullable=False)  # 'goaml', 'aml_policy', 'aml_inspection'
    status = Column(String, default="active")  # 'active', 'completed', 'cancelled'
    
    # Payment reference
    payment_id = Column(String, ForeignKey("payments.id"))
    
    # Service details
    purchased_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime)
    notes = Column(String)
    
    # Metadata
    extra_metadata = Column("metadata", JSON)
    
    def __repr__(self):
        return f"<Addon(id={self.id}, type={self.addon_type}, status={self.status})>"

class WebhookLog(Base):
    __tablename__ = "webhook_logs"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    
    # Webhook details
    source = Column(String, nullable=False)  # 'mamopay'
    event_type = Column(String)
    payload = Column(JSON)
    
    # Processing
    processed = Column(Boolean, default=False)
    processed_at = Column(DateTime)
    error = Column(String)
    
    # Timestamps
    received_at = Column(DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f"<WebhookLog(id={self.id}, source={self.source}, processed={self.processed})>"

class AuditLog(Base):
    __tablename__ = "audit_logs"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String, ForeignKey("users.id"))
    
    # Action details
    action = Column(String, nullable=False)  # 'login', 'payment', 'subscription_change', etc.
    resource_type = Column(String)
    resource_id = Column(String)
    
    # Details
    ip_address = Column(String)
    user_agent = Column(String)
    details = Column(JSON)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f"<AuditLog(id={self.id}, action={self.action})>"

class Invoice(Base):
    __tablename__ = "invoices"
    
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    payment_id = Column(String, ForeignKey("payments.id"))
    
    # Invoice details
    invoice_number = Column(String, unique=True, nullable=False)
    amount = Column(Float, nullable=False)
    currency = Column(String, default="AED")
    tax_amount = Column(Float, default=0)
    total_amount = Column(Float, nullable=False)
    
    # Billing details
    billing_name = Column(String)
    billing_email = Column(String)
    billing_address = Column(String)
    billing_company = Column(String)
    tax_registration_number = Column(String)
    
    # Status
    status = Column(String, default="draft")  # 'draft', 'sent', 'paid', 'void'
    
    # Timestamps
    issue_date = Column(DateTime, default=datetime.utcnow)
    due_date = Column(DateTime)
    paid_date = Column(DateTime)
    
    # Invoice items
    items = Column(JSON)
    
    # PDF
    pdf_url = Column(String)
    
    def __repr__(self):
        return f"<Invoice(id={self.id}, number={self.invoice_number}, status={self.status})>"

# Helper function to initialize plan limits
def get_plan_limits(plan: SubscriptionPlanEnum) -> dict:
    """Get usage limits for a subscription plan"""
    limits = {
        SubscriptionPlanEnum.FREE: {
            "kyc_limit": 4,  # per year
            "risk_limit": 2,  # per year
            "cra_limit": 1,  # per year
            "duration_days": 365
        },
        SubscriptionPlanEnum.PRO: {
            "kyc_limit": 10,  # per month
            "risk_limit": 10,  # per month
            "cra_limit": 5,  # per month
            "duration_days": 30
        },
        SubscriptionPlanEnum.PREMIUM: {
            "kyc_limit": None,  # Unlimited
            "risk_limit": None,  # Unlimited
            "cra_limit": None,  # Unlimited
            "duration_days": 30
        }
    }
    return limits.get(plan, limits[SubscriptionPlanEnum.FREE])