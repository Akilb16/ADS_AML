import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from '../lib/supabase'
import { Shield, FileText, Users } from 'lucide-react'

const LoginPage = () => {
  const navigate = useNavigate()
  const [authError, setAuthError] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(false)

  // Handle auth errors
  React.useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('LoginPage - Auth event:', event, session)
      setIsLoading(false)
      
      if (event === 'SIGNED_IN') {
        setAuthError(null)
        // Check if user selected a plan before login
        const selectedPlan = localStorage.getItem('selectedPlan')
        if (selectedPlan) {
          localStorage.removeItem('selectedPlan')
          // You can store the selected plan in user preferences here
          console.log('User selected plan:', selectedPlan)
        }
        navigate('/')
      }
      
      if (event === 'SIGN_IN_ERROR') {
        setAuthError('Failed to sign in. Please try again.')
      }
     if (event === 'SIGNED_OUT') {
       navigate('/')
     }
    })

    return () => subscription.unsubscribe()
  }, [navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <img 
              src="/ADS main logo.png" 
              alt="ADS Management Logo" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
            KYC & AML Risk Assessment
          </h1>
          <p className="text-lg text-teal-600 font-medium">
            Powered by ADS Management Tax Consultancy LLC
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to access your compliance dashboard</p>
          </div>

          {authError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{authError}</p>
            </div>
          )}

          {isLoading && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-600 flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                Signing you in...
              </p>
            </div>
          )}
          <Auth
            supabaseClient={supabase}
            onlyThirdPartyProviders={false}
            magicLink={true}
            showLinks={true}
            redirectTo={`${window.location.origin}/`}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: '#0d9488',
                    brandAccent: '#0f766e',
                    brandButtonText: 'white',
                    defaultButtonBackground: '#f8fafc',
                    defaultButtonBackgroundHover: '#f1f5f9',
                    inputBackground: 'white',
                    inputBorder: '#d1d5db',
                    inputBorderHover: '#0d9488',
                    inputBorderFocus: '#0d9488',
                  },
                  space: {
                    buttonPadding: '12px 16px',
                    inputPadding: '12px 16px',
                  },
                  borderWidths: {
                    buttonBorderWidth: '1px',
                    inputBorderWidth: '1px',
                  },
                  radii: {
                    borderRadiusButton: '8px',
                    buttonBorderRadius: '8px',
                    inputBorderRadius: '8px',
                  },
                },
              },
              className: {
                container: 'auth-container',
                button: 'auth-button',
                input: 'auth-input',
              },
            }}
            providers={['google']}
            localization={{
              variables: {
                sign_in: {
                  email_label: 'Email Address',
                  password_label: 'Password',
                  button_label: 'Sign In',
                  loading_button_label: 'Signing In...',
                  social_provider_text: 'Sign in with {{provider}}',
                  link_text: "Don't have an account? Sign up",
                  email_input_placeholder: 'Enter your email address',
                  password_input_placeholder: 'Enter your password',
                },
                sign_up: {
                  email_label: 'Email Address',
                  password_label: 'Password',
                  button_label: 'Create Account',
                  loading_button_label: 'Creating Account...',
                  social_provider_text: 'Sign up with {{provider}}',
                  link_text: 'Already have an account? Sign in',
                  email_input_placeholder: 'Enter your email address',
                  password_input_placeholder: 'Create a password',
                },
              },
            }}
          />


          </div>
        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
            <div className="p-3 bg-teal-100 rounded-lg w-fit mx-auto mb-3">
              <FileText className="h-6 w-6 text-teal-600" />
            </div>
            <div className="text-sm font-medium text-gray-800">KYC Forms</div>
            <div className="text-xs text-gray-500 mt-1">Complete compliance forms</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
            <div className="p-3 bg-red-100 rounded-lg w-fit mx-auto mb-3">
              <Shield className="h-6 w-6 text-red-600" />
            </div>
            <div className="text-sm font-medium text-gray-800">Risk Assessment</div>
            <div className="text-xs text-gray-500 mt-1">Automated risk scoring</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
            <div className="p-3 bg-purple-100 rounded-lg w-fit mx-auto mb-3">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <div className="text-sm font-medium text-gray-800">CRA Reports</div>
            <div className="text-xs text-gray-500 mt-1">Professional reports</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
            <div className="p-3 bg-blue-100 rounded-lg w-fit mx-auto mb-3">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-sm font-medium text-gray-800">Customer Mgmt</div>
            <div className="text-xs text-gray-500 mt-1">Manage client data</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-500">
            © 2025 ADS Management Tax Consultancy LLC. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Secure • Compliant • Professional
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage