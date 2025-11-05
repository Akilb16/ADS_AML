// src/pages/PaymentSuccessPage.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, XCircle, Loader, ArrowRight } from 'lucide-react';
import { paymentService } from '../services/paymentService';

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [paymentStatus, setPaymentStatus] = useState<{
    loading: boolean;
    success: boolean | null;
    details: any;
  }>({
    loading: true,
    success: null,
    details: null
  });

  useEffect(() => {
    // Check payment callback
    const callback = paymentService.handlePaymentCallback();
    
    if (callback) {
      setPaymentStatus({
        loading: false,
        success: callback.success,
        details: callback.details
      });
    } else {
      setPaymentStatus({
        loading: false,
        success: false,
        details: null
      });
    }
  }, []);

  if (paymentStatus.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="h-16 w-16 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800">Processing your payment...</h2>
          <p className="text-gray-600 mt-2">Please wait while we confirm your transaction</p>
        </div>
      </div>
    );
  }

  if (paymentStatus.success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
          <div className="mb-8">
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle className="h-16 w-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl font-black text-gray-900 mb-4">
            Payment Successful! 🎉
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            Thank you for your purchase. Your subscription has been activated.
          </p>

          {paymentStatus.details && (
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
              <h3 className="font-bold text-gray-800 mb-4">Transaction Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-mono text-gray-800">{paymentStatus.details.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Link ID:</span>
                  <span className="font-mono text-gray-800">{paymentStatus.details.paymentLinkId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-800">{paymentStatus.details.createdAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="text-emerald-600 font-bold uppercase">{paymentStatus.details.status}</span>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <Link
              to="/kyc"
              className="block w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-emerald-700 hover:to-green-700 transition-all hover:scale-105 hover:shadow-2xl"
            >
              Go to Dashboard
              <ArrowRight className="inline ml-2 h-5 w-5" />
            </Link>
            
            <Link
              to="/"
              className="block w-full bg-gray-100 text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-200 transition-all"
            >
              Back to Home
            </Link>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
            <p className="text-sm text-blue-800">
              📧 A confirmation email has been sent to your registered email address with your subscription details.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
        <div className="mb-8">
          <div className="mx-auto w-24 h-24 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center">
            <XCircle className="h-16 w-16 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl font-black text-gray-900 mb-4">
          Payment Failed
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          We couldn't process your payment. Please try again.
        </p>

        <div className="space-y-4">
          <button
            onClick={() => navigate('/#pricing')}
            className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all hover:scale-105 hover:shadow-2xl"
          >
            Try Again
            <ArrowRight className="inline ml-2 h-5 w-5" />
          </button>
          
          <Link
            to="/"
            className="block w-full bg-gray-100 text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-200 transition-all"
          >
            Back to Home
          </Link>
        </div>

        <div className="mt-8 p-4 bg-yellow-50 rounded-xl border-2 border-yellow-200">
          <p className="text-sm text-yellow-800 mb-2">
            ⚠️ If you continue to experience issues, please contact our support team.
          </p>
          <div className="flex justify-center space-x-4 mt-3">
            <a 
              href="mailto:aml@adsauditors.com"
              className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
            >
              Email Support
            </a>
            <span className="text-gray-400">|</span>
            <a 
              href="https://wa.me/971507089414"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 font-semibold text-sm"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;