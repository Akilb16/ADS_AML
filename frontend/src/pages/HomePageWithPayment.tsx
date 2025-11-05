// HomePageMerged.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  FileText,
  Shield,
  Users,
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
  Zap,
  BarChart3,
  Sparkles,
  ChevronDown,
  Play,
  Loader,
} from "lucide-react";


const HomePageMerged: React.FC = () => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  // Loading states for plan/addon actions
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [loadingAddon, setLoadingAddon] = useState<string | null>(null);

 
  const plans = [
    {
      id: "free",
      name: "Free Plan",
      price: "0",
      period: "/month",
      originalPrice: null,
      description: "Perfect for small businesses getting started with compliance",
      features: [
        "KYC Forms: 4 times/year",
        "Risk Assessment: 2 times/year",
        "CRA Forms: 1 time/year",
        "Customer Management: Locked",
        "Standard email support",
        "Basic reporting",
      ],
      color: "emerald",
      gradient: "from-emerald-500 to-teal-600",
      popular: false,
      buttonText: "Start Free",
      savings: null,
      action: "start-free",
    },
    {
      id: "pro",
      name: "Pro Plan",
      price: "599",
      period: "/month",
      originalPrice: "1000",
      description: "Ideal for growing businesses with regular compliance needs",
      features: [
        "KYC Forms: 10 times/month",
        "Risk Assessment: 10 times/month",
        "CRA Forms: 5 times/month",
        "Customer Management: Limited",
        "Priority email & phone support",
        "Advanced reporting features",
        "Enhanced customer support",
        "Compliance consulting",
      ],
      color: "blue",
      gradient: "from-blue-500 to-indigo-600",
      popular: true,
      buttonText: "Choose Pro",
      savings: 40,
      action: "pay",
    },
    {
      id: "premium",
      name: "Premium Plan",
      price: "999",
      period: "/month",
      originalPrice: "3000",
      description: "Complete solution for enterprises with unlimited access",
      features: [
        "KYC Forms: Unlimited",
        "Risk Assessment: Unlimited",
        "CRA Reports: Unlimited",
        "Customer Management: Unlimited",
        "Dedicated account manager",
        "Advanced analytics & reporting",
        "SAR/STR Reporting",
        "AML Training Certificate",
        "PEP & MIS Register",
      ],
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      popular: false,
      buttonText: "Go Premium",
      savings: 67,
      action: "pay",
    },
  ];

  // Add-ons
  const addOnServices = [
    {
      id: "goaml",
      title: "GoAML Registration",
      description: "Complete GoAML system registration and setup for your business compliance requirements.",
      icon: Globe,
      gradient: "from-orange-500 via-red-500 to-pink-600",
      pricing: { free: "499", pro: "299", premium: "199" },
      features: ["System Setup", "FIU Registration", "Staff Training", "Technical Support"],
    },
    {
      id: "aml_policy",
      title: "AML Policy Framework",
      description: "Comprehensive AML policy development and implementation for regulatory compliance.",
      icon: Lock,
      gradient: "from-red-500 via-pink-500 to-purple-600",
      pricing: { free: "2,499", pro: "1,999", premium: "1,499" },
      features: ["Policy Development", "Risk Procedures", "Training Materials", "Monitoring Tools"],
    },
    {
      id: "aml_inspection",
      title: "AML Inspection Support",
      description: "Professional AML inspection handling and regulatory compliance support.",
      icon: Award,
      gradient: "from-indigo-500 via-purple-500 to-blue-600",
      pricing: { custom: true },
      features: ["Expert Representation", "Inspection Management", "Documentation Prep", "Post-Inspection Support"],
    },
  ];

  const stats = [
    { number: "1,000+", label: "Businesses Trust Us", icon: Building, color: "emerald" },
    { number: "50,000+", label: "Forms Processed", icon: FileText, color: "blue" },
    { number: "99.9%", label: "Compliance Rate", icon: CheckCircle, color: "green" },
    { number: "24/7", label: "Support Available", icon: Clock, color: "purple" },
  ];

  // Payment logic - tries a mock endpoint then falls back to alert
  const handlePlanSelection = async (planId: string, action: string) => {
    if (!user) {
      alert("Please log in to continue");
      return;
    }

    if (action === "start-free") {
      // Redirect to KYC forms / onboarding
      alert("Redirecting to KYC forms...");
      // In a real app you might route: navigate('/onboarding') or similar
      return;
    }

    if (action === "pay") {
      setLoadingPlan(planId);
      try {
        // mock payload — expand as needed for your backend
        const payload = { planId, userEmail: user?.email };

        // Try contacting the mock backend endpoint
        const res = await fetch("/api/payments/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          // Backend not available or returned error — fallback
          console.warn("payments/create returned non-ok, falling back to alert");
          alert(`Processing payment for ${planId} plan... (demo)`);
        } else {
          const json = await res.json();
          if (json?.checkoutUrl) {
            // Redirect to checkout if provided
            window.location.href = json.checkoutUrl;
            return;
          }
          if (json?.success) {
            alert(`Payment initiated for ${planId}. Check your email for next steps.`);
          } else {
            alert(`Payment flow could not be started for ${planId}.`);
          }
        }
      } catch (error) {
        console.error("Payment error:", error);
        alert("Failed to create payment. Please try again later (demo fallback).");
      } finally {
        setLoadingPlan(null);
      }
    }
  };

  const handleAddonPurchase = async (addonId: string) => {
    if (!user) {
      alert("Please log in to continue");
      return;
    }

    // AML inspection: open WhatsApp (direct contact)
    if (addonId === "aml_inspection") {
      window.open("https://wa.me/971507089414", "_blank");
      return;
    }

    setLoadingAddon(addonId);
    try {
      const payload = { addonId, userEmail: user?.email };

      const res = await fetch("/api/addons/purchase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        console.warn("addons/purchase returned non-ok, falling back to alert");
        alert(`Processing payment for addon: ${addonId} (demo)`);
      } else {
        const json = await res.json();
        if (json?.checkoutUrl) {
          window.location.href = json.checkoutUrl;
          return;
        }
        if (json?.success) {
          alert(`Addon purchase initiated: ${addonId}. Check email for details.`);
        } else {
          alert(`Could not start addon purchase for ${addonId}.`);
        }
      }
    } catch (error) {
      console.error("Addon payment error:", error);
      alert("Failed to create addon payment. Please try again later (demo fallback).");
    } finally {
      setLoadingAddon(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-700">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-400/10 to-orange-600/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50 transition-all duration-500">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-4 animate-slide-in-left">
              <div className="relative">
                <img src="/ADS main logo.png" alt="ADS Management Logo" className="h-14 w-auto animate-float drop-shadow-lg" />
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full opacity-20 blur animate-pulse-slow"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">KYC & AML Platform</h1>
                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">ADS Management Tax Consultancy LLC</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center space-x-6 animate-slide-in-right">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 text-gray-600 dark:text-gray-300 hover:from-emerald-100 hover:to-blue-100 dark:hover:from-emerald-900/30 dark:hover:to-blue-900/30 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? <Sun className="h-5 w-5 animate-bounce-in group-hover:rotate-180 transition-transform duration-500" /> : <Moon className="h-5 w-5 animate-bounce-in group-hover:rotate-180 transition-transform duration-500" />}
              </button>

              {user ? (
                <div className="flex items-center space-x-4 px-6 py-3 bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-xl border border-emerald-200 dark:border-emerald-700/50 shadow-lg backdrop-blur-sm">
                  <div className="p-2 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full shadow-lg">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-gray-800 dark:text-white block">Welcome back!</span>
                    <span className="text-xs text-gray-600 dark:text-gray-300">{user.email}</span>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="group flex items-center px-8 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-xl hover:from-emerald-700 hover:to-blue-700 transition-all duration-300 font-semibold text-base hover:scale-105 hover:shadow-xl shadow-lg">
                  <span>Get Started</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-100 to-blue-100 dark:from-emerald-900/30 dark:to-blue-900/30 rounded-full border border-emerald-200 dark:border-emerald-700/50 mb-8 animate-bounce-in">
              <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mr-2 animate-pulse" />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">UAE AML/CFT Compliant Platform</span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 dark:text-white mb-8 animate-slide-up leading-tight">
              Professional
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 animate-glow">AML Solutions</span>
            </h1>

            <p className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6 animate-slide-up max-w-4xl mx-auto" style={{ animationDelay: "0.1s" }}>
              Powered by ADS Management Tax Consultancy LLC
            </p>

            <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: "0.2s" }}>
              {user ? (
                "Access your comprehensive compliance dashboard with advanced KYC forms, automated risk assessments, and professional CRA reports. Streamline your regulatory processes with our cutting-edge platform."
              ) : (
                "Transform your compliance operations with our intelligent KYC forms, automated AML risk assessments, and professional CRA reports. Fully compliant with UAE regulations and FATF standards."
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
              {user ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl">
                  <Link to="/kyc" className="group relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-6 hover:from-emerald-700 hover:to-teal-800 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative text-center">
                      <FileText className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <div className="font-bold text-lg mb-1">KYC Forms</div>
                      <div className="text-sm opacity-90">Compliance Forms</div>
                    </div>
                  </Link>

                  <Link to="/risk-assessment" className="group relative overflow-hidden bg-gradient-to-r from-red-600 to-rose-700 text-white rounded-2xl p-6 hover:from-red-700 hover:to-rose-800 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative text-center">
                      <Shield className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <div className="font-bold text-lg mb-1">Risk Assessment</div>
                      <div className="text-sm opacity-90">AML Analysis</div>
                    </div>
                  </Link>

                  <Link to="/cra-report" className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-violet-700 text-white rounded-2xl p-6 hover:from-purple-700 hover:to-violet-800 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative text-center">
                      <BarChart3 className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <div className="font-bold text-lg mb-1">CRA Reports</div>
                      <div className="text-sm opacity-90">Risk Reports</div>
                    </div>
                  </Link>

                  <Link to="/customer-management" className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-6 hover:from-blue-700 hover:to-indigo-800 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative text-center">
                      <Users className="h-8 w-8 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                      <div className="font-bold text-lg mb-1">Customer Mgmt</div>
                      <div className="text-sm opacity-90">Client Database</div>
                    </div>
                  </Link>
                </div>
              ) : (
                <Link to="/login" className="group relative overflow-hidden inline-flex items-center px-10 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-2xl hover:from-emerald-700 hover:to-blue-700 transition-all duration-500 font-bold text-xl hover:scale-105 hover:shadow-2xl shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center">
                    <Play className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                    <span>Start Free Trial</span>
                    <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="group text-center animate-bounce-in hover:scale-105 transition-all duration-500" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`relative p-6 bg-gradient-to-br from-${stat.color}-100 to-${stat.color}-200 dark:from-${stat.color}-900/30 dark:to-${stat.color}-800/30 rounded-2xl w-fit mx-auto mb-6 animate-float shadow-lg group-hover:shadow-2xl transition-all duration-500`}>
                  <div className={`absolute inset-0 bg-gradient-to-r from-${stat.color}-400/20 to-${stat.color}-600/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  <stat.icon className={`relative h-10 w-10 text-${stat.color}-600 dark:text-${stat.color}-400 group-hover:scale-110 transition-transform duration-300`} />
                </div>
                <div className="text-4xl lg:text-5xl font-black text-gray-800 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-blue-600 transition-all duration-500">
                  {stat.number}
                </div>
                <div className="text-base font-semibold text-gray-600 dark:text-gray-300 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features (only shown to logged-in users) */}
      {user && (
        <section className="relative py-24 bg-gradient-to-br from-gray-50 to-slate-100 dark:from-gray-900 dark:to-slate-900 transition-colors duration-500">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-20 animate-fade-in">
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-100 to-blue-100 dark:from-emerald-900/30 dark:to-blue-900/30 rounded-full border border-emerald-200 dark:border-emerald-700/50 mb-6">
                <Zap className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mr-2 animate-pulse" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Complete Compliance Suite</span>
              </div>
              <h2 className="text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
                Powerful Features for
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">Modern Compliance</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Everything you need to meet UAE AML/CFT requirements with advanced automation and intelligent workflows
              </p>
            </div>

            <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
              {[
                {
                  icon: FileText,
                  title: "KYC Forms",
                  description: "Comprehensive Know Your Customer forms for individuals and corporations across multiple sectors",
                  color: "emerald",
                  gradient: "from-emerald-400 to-teal-500",
                  stats: "4 Form Types",
                },
                {
                  icon: Shield,
                  title: "Risk Assessment",
                  description: "Advanced AML risk scoring with FATF compliance and automated analysis algorithms",
                  color: "red",
                  gradient: "from-red-400 to-rose-500",
                  stats: "14 Risk Factors",
                },
                {
                  icon: FileText,
                  title: "CRA Reports",
                  description: "Professional Customer Risk Assessment reports with comprehensive analysis and documentation",
                  color: "purple",
                  gradient: "from-purple-400 to-violet-500",
                  stats: "450+ Words",
                },
                {
                  icon: Users,
                  title: "Customer Management",
                  description: "Centralized database for all client information and compliance records with advanced filtering",
                  color: "blue",
                  gradient: "from-blue-400 to-cyan-500",
                  stats: "Unlimited Storage",
                },
              ].map((feature, index) => (
                <div key={index} className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-3xl transition-all duration-700 border border-gray-200/50 dark:border-gray-700/50 hover:-translate-y-4 hover:scale-105 animate-slide-up overflow-hidden" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700`}></div>

                  <div className="relative">
                    <div className={`p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl w-fit mb-6 group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                      <feature.icon className="h-10 w-10 text-white" />
                    </div>

                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-blue-600 transition-all duration-500">{feature.title}</h3>
                      <div className={`inline-flex items-center px-3 py-1 bg-${feature.color}-100 dark:bg-${feature.color}-900/30 text-${feature.color}-700 dark:text-${feature.color}-300 rounded-full text-sm font-semibold`}>{feature.stats}</div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing Section (with payment logic) */}
      <section id="pricing" className="relative py-24 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full border border-blue-200 dark:border-blue-700/50 mb-6">
              <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2 animate-pulse" />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Flexible Pricing Plans</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
              Choose Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Perfect Plan</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">Transparent pricing designed to scale with your business needs</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={plan.id}
                className={`group relative bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 transition-all duration-700 hover:-translate-y-6 hover:shadow-3xl animate-bounce-in overflow-hidden ${plan.popular ? "border-blue-500 dark:border-blue-400 scale-105 ring-4 ring-blue-500/20" : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700`}></div>

                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="relative">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full text-sm font-bold shadow-2xl animate-pulse-slow">
                        <Star className="inline h-4 w-4 mr-2" />
                        Most Popular
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur opacity-50 animate-glow"></div>
                    </div>
                  </div>
                )}

                <div className="relative p-8 lg:p-10">
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${plan.gradient} text-white rounded-full text-sm font-bold mb-4 shadow-lg`}>{plan.name}</div>

                    <div className="mb-6">
                      {plan.originalPrice && (
                        <div className="mb-3">
                          <span className="text-xl text-gray-500 dark:text-gray-400 line-through font-semibold">
                            AED {plan.originalPrice}
                          </span>
                          {plan.savings && <span className="ml-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">SAVE {plan.savings}%</span>}
                        </div>
                      )}
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-lg font-semibold text-gray-600 dark:text-gray-400">AED</span>
                        <span className="text-5xl lg:text-6xl font-black text-gray-900 dark:text-white">{plan.price}</span>
                        <span className="text-xl font-semibold text-gray-600 dark:text-gray-400">{plan.period}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start group/item">
                        <div className={`p-1 bg-gradient-to-r ${plan.gradient} rounded-full mr-4 mt-1 group-hover/item:scale-110 transition-transform duration-300`}>
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300 text-base leading-relaxed group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors duration-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Payment button: uses handlePlanSelection */}
                  <button
                    onClick={() => handlePlanSelection(plan.id, plan.action)}
                    disabled={loadingPlan === plan.id}
                    className={`group/btn relative overflow-hidden w-full inline-flex items-center justify-center px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl ${plan.popular ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-xl" : `bg-gradient-to-r ${plan.gradient} text-white hover:shadow-xl`}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative flex items-center">
                      {loadingPlan === plan.id ? (
                        <>
                          <Loader className="animate-spin h-5 w-5 mr-2" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>{plan.buttonText}</span>
                          <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
                        </>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-on Services Section */}
      {/* Add-on Services Section */}
<section className="relative py-24 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-slate-900 transition-colors duration-500">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="text-center mb-20 animate-fade-in">
      <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 rounded-full border border-orange-200 dark:border-orange-700/50 mb-6">
        <Award className="h-5 w-5 text-orange-600 dark:text-orange-400 mr-2 animate-pulse" />
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Professional Add-on Services
        </span>
      </div>
      <h2 className="text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
        Expert Compliance
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
          Solutions
        </span>
      </h2>
      <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
        Comprehensive professional services tailored to your regulatory requirements
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-10">
      {addOnServices.map((service, index) => (
        // ✅ Wrap the entire return in a single parent element (Fragment)
        <div
          key={service.id}
          className="group relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden hover:shadow-3xl transition-all duration-700 hover:-translate-y-6 animate-slide-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Header with gradient */}
          <div className={`relative bg-gradient-to-br ${service.gradient} p-8 lg:p-10`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 animate-float"></div>
            <div className="relative">
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl group-hover:scale-110 transition-transform duration-500 shadow-lg">
                  <service.icon className="h-12 w-12 text-white animate-float" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white mb-2 leading-tight">{service.title}</h3>
                  <p className="text-white/80 font-medium text-base">Expert Implementation</p>
                </div>
              </div>
              <p className="text-white/90 leading-relaxed text-lg">{service.description}</p>
            </div>
          </div>

          <div className="p-8 lg:p-10">
            {/* Features */}
            <div className="mb-8">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <div className="p-2 bg-gradient-to-r from-emerald-100 to-blue-100 dark:from-emerald-900/30 dark:to-blue-900/30 rounded-lg mr-3">
                  <Target className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                What's Included
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {service.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-emerald-300 dark:hover:border-emerald-600 transition-colors duration-300"
                  >
                    <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-700/50 dark:to-slate-700/50 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-600 mb-8">
              {service.pricing.custom ? (
                <div className="text-center">
                  <h5 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center justify-center">
                    <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg mr-3 text-white">
                      💼
                    </div>
                    Custom Consultation
                  </h5>
                  <p className="text-gray-600 dark:text-gray-300 text-base mb-6 leading-relaxed">
                    Pricing varies based on inspection complexity, scope, and
                    specific requirements. Contact us for a detailed assessment
                    and personalized quote.
                  </p>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border-2 border-indigo-300 dark:border-indigo-600 shadow-lg">
                    <div className="text-indigo-600 dark:text-indigo-400 font-bold text-lg mb-2">
                      📞 Contact for Quote
                    </div>
                    <div className="text-sm text-indigo-700 dark:text-indigo-300">
                      Tailored to your needs
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h5 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center flex items-center justify-center">
                    <div className="p-2 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg mr-3 text-white">
                      💰
                    </div>
                    Pricing Tiers
                  </h5>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                      <thead>
                        <tr className="bg-gray-100 dark:bg-gray-700">
                          <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-gray-700 dark:text-gray-300">
                            Plan
                          </th>
                          <th className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-gray-700 dark:text-gray-300">
                            Price
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white dark:bg-gray-800">
                          <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-teal-600 dark:text-teal-400">
                            Free Plan
                          </td>
                          <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-center">
                            {service.pricing.free}
                          </td>
                        </tr>
                        <tr className="bg-gray-50 dark:bg-gray-750">
                          <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                            Pro Plan
                          </td>
                          <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-center">
                            {service.pricing.pro}
                          </td>
                        </tr>
                        <tr className="bg-white dark:bg-gray-800">
                          <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-purple-600 dark:text-purple-400">
                            Premium Plan
                          </td>
                          <td className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-bold text-center">
                            {service.pricing.premium}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>

            <div className="text-center">
              <button
                onClick={() => handleAddonPurchase(service.id)}
                disabled={loadingAddon === service.id}
                className={`group/btn relative overflow-hidden inline-flex items-center px-8 py-4 bg-gradient-to-r ${service.gradient} text-white rounded-2xl hover:shadow-2xl transition-all duration-500 font-bold text-base hover:scale-105`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex items-center">
                  {loadingAddon === service.id ? (
                    <>
                      <Loader className="animate-spin h-5 w-5 mr-2" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {service.title === "AML Inspection Support"
                          ? "Get Custom Quote"
                          : "Get Started Today"}
                      </span>
                      <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Contact Section */}
      <section className="relative py-24 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-100 to-blue-100 dark:from-emerald-900/30 dark:to-blue-900/30 rounded-full border border-emerald-200 dark:border-emerald-700/50 mb-6">
              <Mail className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mr-2 animate-pulse" />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Expert Support</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
              Ready to Get
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">Started?</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">Connect with our compliance experts for personalized consultation and implementation support</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <div className="group relative bg-gradient-to-br from-emerald-50 to-teal-100 dark:from-emerald-900/20 dark:to-teal-800/20 rounded-3xl p-10 border border-emerald-200 dark:border-emerald-700/50 hover:shadow-3xl transition-all duration-700 hover:-translate-y-4 animate-slide-in-left overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="p-5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl animate-float shadow-2xl group-hover:scale-110 transition-transform duration-500">
                    <Mail className="h-10 w-10 text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Email Consultation</h3>
                    <p className="text-emerald-600 dark:text-emerald-400 font-semibold text-lg">Professional Support</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">Reach out to our compliance experts for personalized consultation, detailed pricing information, and implementation guidance.</p>
                <a href="mailto:aml@adsauditors.com" className="group/btn relative overflow-hidden inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl hover:from-emerald-700 hover:to-teal-800 transition-all duration-500 font-bold text-lg hover:scale-105 hover:shadow-2xl shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center">
                    <span>aml@adsauditors.com</span>
                    <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
                  </div>
                </a>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/20 rounded-3xl p-10 border border-green-200 dark:border-green-700/50 hover:shadow-3xl transition-all duration-700 hover:-translate-y-4 animate-slide-in-right overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="p-5 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl animate-float shadow-2xl group-hover:scale-110 transition-transform duration-500">
                    <Phone className="h-10 w-10 text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-2">WhatsApp Support</h3>
                    <p className="text-green-600 dark:text-green-400 font-semibold text-lg">Instant Response</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">Connect with us instantly on WhatsApp for quick responses, immediate assistance, and real-time support for your compliance queries.</p>
                <a href="https://wa.me/971507089414" target="_blank" rel="noopener noreferrer" className="group/btn relative overflow-hidden inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-2xl hover:from-green-700 hover:to-emerald-800 transition-all duration-500 font-bold text-lg hover:scale-105 hover:shadow-2xl shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative flex items-center">
                    <span>+971 50 708 9414</span>
                    <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 dark:from-black dark:via-gray-900 dark:to-black text-white py-20 transition-colors duration-500 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-emerald-600/10 to-blue-600/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-12">
            <div className="lg:col-span-2 animate-fade-in">
              <div className="flex items-center space-x-4 mb-8">
                <div className="relative">
                  <img src="/ADS main logo.png" alt="ADS Management Logo" className="h-16 w-auto animate-float drop-shadow-2xl" />
                  <div className="absolute -inset-3 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full opacity-20 blur animate-pulse-slow"></div>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-1">KYC & AML Platform</h3>
                  <p className="text-emerald-400 font-semibold text-lg">ADS Management Tax Consultancy LLC</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-8 text-lg">Professional compliance solutions for businesses in the UAE. Transform your regulatory processes with our comprehensive platform designed for modern compliance requirements.</p>
              <div className="flex space-x-4">
                <a href="mailto:aml@adsauditors.com" className="group p-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-2xl">
                  <Mail className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="https://wa.me/971507089414" target="_blank" rel="noopener noreferrer" className="group p-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-2xl">
                  <Phone className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>

            <div className="animate-slide-in-left">
              <h4 className="text-xl font-bold mb-8 text-white">Services</h4>
              <ul className="space-y-4 text-gray-300">
                {["KYC Forms", "Risk Assessment", "CRA Reports", "Customer Management", "GoAML Registration", "AML Policy Framework"].map((service, index) => (
                  <li key={index} className="group flex items-center hover:text-emerald-400 transition-all duration-300 cursor-pointer text-base">
                    <ChevronDown className="h-4 w-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
                    <span className="group-hover:translate-x-2 transition-transform duration-300">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-slide-in-right">
              <h4 className="text-xl font-bold mb-8 text-white">Company</h4>
              <ul className="space-y-4 text-gray-300">
                {["About Us", "Contact", "Privacy Policy", "Terms of Service", "Support", "Documentation"].map((item, index) => (
                  <li key={index} className="group flex items-center hover:text-emerald-400 transition-all duration-300 cursor-pointer text-base">
                    <ChevronDown className="h-4 w-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
                    <span className="group-hover:translate-x-2 transition-transform duration-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700/50 mt-16 pt-10 text-center animate-fade-in">
            <div className="bg-gradient-to-r from-gray-800/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
              <p className="text-gray-400 text-lg font-semibold mb-2">© 2025 ADS Management Tax Consultancy LLC. All rights reserved.</p>
              <p className="text-gray-500 text-base">UAE AML/CFT Compliant • FATF Standards • Professional Compliance Solutions</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePageMerged;
