import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  ArrowLeft, 
  CheckCircle, 
  Star, 
  ArrowRight, 
  Sun, 
  Moon,
  Mail,
  Phone,
  Building,
  Award,
  Globe,
  TrendingUp,
  Lock,
  Clock,
  Target,
  Users,
  FileText,
  Shield
} from 'lucide-react';

const PricingPage = () => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const plans = [
    {
      name: 'Free Plan',
      price: 'AED 0',
      period: '/month',
      originalPrice: null,
      description: 'Perfect for small businesses getting started with compliance',
      features: [
        'KYC Forms',
        'Risk Assessment', 
        'CRA Forms',
        'Customer Management',
        'Usage limit: 5 times per year',
        'Standard email support'
      ],
      color: 'teal',
      popular: false,
      buttonText: 'Select Free'
    },
    {
      name: 'Pro Plan',
      price: 'AED 599',
      period: '/month',
      originalPrice: 'AED 1000',
      description: 'Ideal for growing businesses with regular compliance needs',
      features: [
        'KYC Forms (20 times)',
        'Risk Assessment (20 times)',
        'Customer Management (20 times)',
        'CRA Forms (5 times)',
        'Priority email & phone support',
        'Advanced reporting features',
        'Bulk processing capabilities'
      ],
      color: 'blue',
      popular: true,
      buttonText: 'Select Pro'
    },
    {
      name: 'Premium Plan',
      price: 'AED 999',
      period: '/month',
      originalPrice: 'AED 3000',
      description: 'Complete solution for enterprises with unlimited access',
      features: [
        'KYC Forms (Unlimited)',
        'Risk Assessment (Unlimited)',
        'CRA Forms (Unlimited)',
        'Customer Management (Unlimited)',
        'Dedicated account manager',
        '24/7 priority support',
        'Custom integrations',
        'Advanced analytics & reporting',
        'API access',
        'White-label solutions'
      ],
      color: 'purple',
      popular: false,
      buttonText: 'Select Premium'
    }
  ];

  const addOnServices = [
    {
      title: 'GoAML Registration',
      description: 'Complete GoAML system registration and setup for your business compliance requirements.',
      icon: Globe,
      color: 'orange',
      gradient: 'from-orange-500 to-red-500',
      features: [
        'Complete GoAML system setup',
        'Registration with UAE FIU',
        'Staff training & documentation',
        'Ongoing technical support'
      ],
      pricing: {
        free: 'AED 499',
        pro: 'AED 299',
        premium: 'AED 199'
      }
    },
    {
      title: 'AML Policy Framework',
      description: 'Comprehensive AML policy development and implementation for regulatory compliance.',
      icon: Lock,
      color: 'red',
      gradient: 'from-red-500 to-pink-500',
      features: [
        'Custom AML policy development',
        'Risk assessment procedures',
        'Staff training materials',
        'Compliance monitoring tools'
      ],
      pricing: {
        free: 'AED 2,499',
        pro: 'AED 1,999',
        premium: 'AED 1,499'
      }
    },
    {
      title: 'AML Inspection',
      description: 'Professional AML inspection handling and regulatory compliance support.',
      icon: Award,
      color: 'indigo',
      gradient: 'from-indigo-500 to-purple-500',
      features: [
        'Expert inspection representation',
        'Complete inspection management',
        'Documentation preparation',
        'Post-inspection support'
      ],
      pricing: {
        custom: true,
        description: 'Pricing varies based on inspection complexity and requirements.'
      }
    }
  ];

  const comparisonFeatures = [
    { name: 'KYC Forms', free: '5/year', pro: '20/month', premium: 'Unlimited' },
    { name: 'Risk Assessment', free: '5/year', pro: '20/month', premium: 'Unlimited' },
    { name: 'Customer Management', free: '5/year', pro: '20/month', premium: 'Unlimited' },
    { name: 'Email Support', free: '✓', pro: '✓', premium: '✓' },
    { name: 'Phone Support', free: '✗', pro: '✓', premium: '✓' },
    { name: 'Priority Support', free: '✗', pro: '✓', premium: '24/7' },
    { name: 'Advanced Reporting', free: '✗', pro: '✓', premium: '✓' },
    { name: 'Bulk Processing', free: '✗', pro: '✓', premium: '✓' },
    { name: 'SAR/STR', free: '✗', pro: '✗', premium: '✓' },
    { name: 'Attending Webinars', free: '✗', pro: '✗', premium: '✓' },
    { name: 'AML Training Certificate', free: '✗', pro: '✗', premium: '✓' },
    { name: 'PEP Register', free: '✗', pro: '✗', premium: '✓' },
    { name: 'MIS Register', free: '✗', pro: '✗', premium: '✓' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-500">
      {/* Header */}
      <header className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-4 animate-slide-in-left">
              <img 
                src="/ADS main logo.png" 
                alt="ADS Management Logo" 
                className="h-12 w-auto animate-float"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">KYC & AML Platform</h1>
                <p className="text-sm text-teal-600 dark:text-teal-400">ADS Management Tax Consultancy LLC</p>
              </div>
            </div>
            
            {/* Navigation */}
            <div className="flex items-center space-x-4 animate-slide-in-right">
              <Link
                to="/"
                className="flex items-center text-teal-600 hover:text-teal-700 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
              
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-110"
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? (
                  <Sun className="h-5 w-5 animate-bounce-in" />
                ) : (
                  <Moon className="h-5 w-5 animate-bounce-in" />
                )}
              </button>
              
              {user ? (
                <div className="flex items-center space-x-3 px-4 py-2 bg-teal-50 dark:bg-teal-900/30 rounded-lg border border-teal-200 dark:border-teal-700">
                  <div className="p-2 bg-teal-100 dark:bg-teal-800 rounded-full">
                    <Users className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-800 dark:text-white">
                    {user.email}
                  </span>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 font-medium hover:scale-105 hover:shadow-lg"
                >
                  Login
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-blue-600/10 dark:from-teal-400/5 dark:to-blue-400/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6 animate-slide-up">
              Choose Your
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600 dark:from-teal-400 dark:to-blue-400 animate-glow">
                {' '}Perfect Plan{' '}
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Flexible pricing options designed to meet the compliance needs of businesses of all sizes. 
              From startups to enterprises, we have the right solution for you.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Subscription Plans
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              All plans include our core compliance tools with varying usage limits and support levels
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className={`relative bg-white dark:bg-gray-900 rounded-2xl shadow-xl border-2 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl animate-bounce-in ${
                  plan.popular 
                    ? 'border-blue-500 dark:border-blue-400 scale-105' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse-slow">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="text-center mb-8">
                    <h3 className={`text-2xl font-bold mb-2 text-${plan.color}-600 dark:text-${plan.color}-400`}>
                      {plan.name}
                    </h3>
                    <div className="mb-4">
                      {plan.originalPrice && (
                        <div className="mb-2">
                          <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                            {plan.originalPrice}{plan.period}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-4xl font-bold text-gray-800 dark:text-white">{plan.price}</span>
                        <span className="text-gray-600 dark:text-gray-300">{plan.period}</span>
                        {plan.originalPrice && (
                          <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-1 rounded-full text-xs font-bold">
                            SAVE {plan.name === 'Pro Plan' ? '40' : plan.name === 'Premium Plan' ? '67' : '0'}%
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle className={`h-5 w-5 text-${plan.color}-600 dark:text-${plan.color}-400 mr-3 mt-0.5 flex-shrink-0`} />
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={user ? "/kyc" : "/login"}
                    className={`w-full inline-flex items-center justify-center px-6 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                        : `bg-${plan.color}-600 dark:bg-${plan.color}-700 text-white hover:bg-${plan.color}-700 dark:hover:bg-${plan.color}-600`
                    }`}
                  >
                    {plan.buttonText}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Detailed Feature Comparison
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Compare all features across our subscription plans
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden animate-slide-up">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-900 dark:text-white">Features</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-teal-600 dark:text-teal-400">Free Plan</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-blue-600 dark:text-blue-400">Pro Plan</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-purple-600 dark:text-purple-400">Premium Plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                  {comparisonFeatures.map((feature, index) => (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {feature.name}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-300">
                        {feature.free}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-300">
                        {feature.pro}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-300">
                        {feature.premium}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Add-on Services */}
      <section className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Professional Add-on Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive compliance solutions tailored to your business needs
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {addOnServices.map((service, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`bg-gradient-to-r ${service.gradient} p-6`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <service.icon className="h-8 w-8 text-white animate-float" />
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                      <Target className={`h-5 w-5 mr-2 text-${service.color}-500`} />
                      What's Included:
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`bg-${service.color}-50 dark:bg-${service.color}-900/20 rounded-xl p-4 mb-6 border border-${service.color}-200 dark:border-${service.color}-800`}>
                    {service.pricing.custom ? (
                      <div className="text-center">
                        <h5 className={`font-bold text-${service.color}-800 dark:text-${service.color}-300 mb-3`}>
                          💼 Custom Pricing
                        </h5>
                        <p className={`text-${service.color}-700 dark:text-${service.color}-300 text-sm mb-4`}>
                          {service.pricing.description}
                        </p>
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                          <p className={`text-${service.color}-600 dark:text-${service.color}-400 font-bold text-lg`}>
                            Contact Us for Detailed Pricing
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h5 className={`font-bold text-${service.color}-800 dark:text-${service.color}-300 mb-3 text-center`}>
                          💰 Pricing by Plan
                        </h5>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center p-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="font-bold text-teal-600 dark:text-teal-400">Free Plan</div>
                            <div className={`text-${service.color}-600 dark:text-${service.color}-400 font-bold`}>{service.pricing.free}</div>
                            <div className="text-gray-500 text-xs">+ VAT</div>
                          </div>
                          <div className="text-center p-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="font-bold text-blue-600 dark:text-blue-400">Pro Plan</div>
                            <div className={`text-${service.color}-600 dark:text-${service.color}-400 font-bold`}>{service.pricing.pro}</div>
                            <div className="text-gray-500 text-xs">+ VAT</div>
                          </div>
                          <div className="text-center p-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                            <div className="font-bold text-purple-600 dark:text-purple-400">Premium</div>
                            <div className={`text-${service.color}-600 dark:text-${service.color}-400 font-bold`}>{service.pricing.premium}</div>
                            <div className="text-gray-500 text-xs">+ VAT</div>
                          </div>
                        </div>
                        <p className={`text-center text-${service.color}-700 dark:text-${service.color}-300 text-xs mt-2 font-medium`}>
                          Higher plans get better pricing!
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Contact our experts for personalized consultation and detailed pricing information.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 rounded-2xl p-8 border border-teal-200 dark:border-teal-700 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-in-left">
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-4 bg-teal-100 dark:bg-teal-800 rounded-full animate-float">
                  <Mail className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Email Us</h3>
                  <p className="text-teal-600 dark:text-teal-400">Get expert consultation</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Reach out to our compliance experts for personalized consultation and detailed pricing information.
              </p>
              <a
                href="mailto:aml@adsauditors.com"
                className="inline-flex items-center px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all duration-300 font-semibold hover:scale-105 hover:shadow-lg"
              >
                aml@adsauditors.com
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-2xl p-8 border border-green-200 dark:border-green-700 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-in-right">
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-4 bg-green-100 dark:bg-green-800 rounded-full animate-float">
                  <Phone className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">WhatsApp</h3>
                  <p className="text-green-600 dark:text-green-400">Instant support</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Connect with us instantly on WhatsApp for quick responses and immediate assistance with your queries.
              </p>
              <a
                href="https://wa.me/971507089414"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-300 font-semibold hover:scale-105 hover:shadow-lg"
              >
                +971 50 708 9414
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2 animate-fade-in">
              <div className="flex items-center space-x-4 mb-6">
                <img 
                  src="/ADS main logo.png" 
                  alt="ADS Management Logo" 
                  className="h-12 w-auto animate-float"
                />
                <div>
                  <h3 className="text-xl font-bold">KYC & AML Platform</h3>
                  <p className="text-teal-400">ADS Management Tax Consultancy LLC</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Professional compliance solutions for businesses in the UAE. 
                Streamline your KYC and AML processes with our comprehensive platform.
              </p>
              <div className="flex space-x-4">
                <div className="p-2 bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors cursor-pointer hover:scale-110">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="p-2 bg-green-600 rounded-lg hover:bg-green-700 transition-colors cursor-pointer hover:scale-110">
                  <Phone className="h-5 w-5" />
                </div>
              </div>
            </div>

            <div className="animate-slide-in-left">
              <h4 className="text-lg font-bold mb-6">Services</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="hover:text-teal-400 transition-colors cursor-pointer">KYC Forms</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">Risk Assessment</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">CRA Reports</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">Customer Management</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">GoAML Registration</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">AML Policy Framework</li>
              </ul>
            </div>

            <div className="animate-slide-in-right">
              <h4 className="text-lg font-bold mb-6">Company</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="hover:text-teal-400 transition-colors cursor-pointer">About Us</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">Contact</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">Privacy Policy</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">Terms of Service</li>
                <li className="hover:text-teal-400 transition-colors cursor-pointer">Support</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 dark:border-gray-700 mt-12 pt-8 text-center animate-fade-in">
            <p className="text-gray-400">
              © 2025 ADS Management Tax Consultancy LLC. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              UAE AML/CFT Compliant • FATF Standards • Professional Compliance Solutions
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;