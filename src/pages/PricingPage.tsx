import { Check, ArrowRight, Sparkles, Zap, Crown } from 'lucide-react';
import { useState } from 'react';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started',
      monthlyPrice: 299,
      annualPrice: 2990,
      icon: Zap,
      features: [
        'Up to 3 ad accounts',
        'Basic AI optimization',
        '10,000 AI credits/month',
        'Weekly performance reports',
        'Email support',
        'Campaign monitoring',
        'Basic analytics',
        'Mobile app access',
      ],
      limitations: [
        'Limited to 3 platforms',
        'Basic automation rules',
      ],
    },
    {
      name: 'Professional',
      description: 'For growing marketing teams',
      monthlyPrice: 799,
      annualPrice: 7990,
      icon: Sparkles,
      popular: true,
      features: [
        'Up to 10 ad accounts',
        'Advanced AI optimization',
        '50,000 AI credits/month',
        'Daily performance reports',
        'Priority email & chat support',
        'AI Analyst Assistant',
        'Advanced analytics & insights',
        'Custom automation rules',
        'A/B testing tools',
        'Creative performance analysis',
        'Budget optimization',
        'Multi-channel attribution',
      ],
      limitations: [],
    },
    {
      name: 'Enterprise',
      description: 'For large organizations at scale',
      monthlyPrice: null,
      annualPrice: null,
      icon: Crown,
      features: [
        'Unlimited ad accounts',
        'Full AI automation suite',
        'Unlimited AI credits',
        'Real-time reporting',
        'Dedicated account manager',
        '24/7 phone support',
        'Custom integrations',
        'API access',
        'White-label options',
        'Advanced security features',
        'Custom SLA',
        'Onboarding & training',
        'Strategic consulting',
        'Early access to new features',
      ],
      limitations: [],
    },
  ];

  const faqs = [
    {
      question: 'What are AI credits?',
      answer: 'AI credits power our optimization algorithms, creative analysis, and AI assistant features. Each analysis, optimization, or query consumes credits. Most businesses on the Professional plan use 20,000-40,000 credits monthly.',
    },
    {
      question: 'Can I change plans later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any charges or credits.',
    },
    {
      question: 'What platforms do you support?',
      answer: 'We support Google Ads, Meta (Facebook & Instagram), LinkedIn, Amazon Ads, Reddit Ads, and X (Twitter) Ads. Enterprise plans can request custom integrations.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! All plans include a 14-day free trial with no credit card required. You\'ll get full access to all features during the trial period.',
    },
    {
      question: 'What happens when I exceed my account limit?',
      answer: 'If you need more ad accounts, you can upgrade to a higher plan or add additional accounts for $99/month each on the Professional plan.',
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with Ryze, contact us within 30 days for a full refund.',
    },
  ];

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.monthlyPrice === null) return 'Custom';
    const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice! / 12;
    return Math.round(price);
  };

  const getSavings = (plan: typeof plans[0]) => {
    if (plan.monthlyPrice === null) return 0;
    return Math.round((plan.monthlyPrice * 12 - plan.annualPrice!) / (plan.monthlyPrice * 12) * 100);
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/80">Flexible Pricing</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Choose Your <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Perfect Plan</span>
          </h1>

          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
            Start with a 14-day free trial. No credit card required. Cancel anytime.
          </p>

          <div className="inline-flex items-center p-1 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Annual <span className="ml-1 text-cyan-400">(Save up to 17%)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl backdrop-blur-sm border transition-all duration-500 animate-slideUp ${
                plan.popular
                  ? 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-400/50 lg:scale-105 lg:-my-4'
                  : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-cyan-400/50'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-8">
                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 mb-4`}>
                  <plan.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-white/60 text-sm mb-6">{plan.description}</p>

                <div className="flex items-end mb-2">
                  {plan.monthlyPrice === null ? (
                    <span className="text-4xl font-bold text-white">Custom</span>
                  ) : (
                    <>
                      <span className="text-2xl text-white/60 font-semibold">$</span>
                      <span className="text-5xl font-bold text-white">{getPrice(plan)}</span>
                      <span className="text-white/60 ml-2">/month</span>
                    </>
                  )}
                </div>

                {billingCycle === 'annual' && plan.monthlyPrice !== null && (
                  <p className="text-sm text-cyan-400">
                    Save {getSavings(plan)}% with annual billing
                  </p>
                )}
              </div>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 mb-8 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {plan.monthlyPrice === null ? 'Contact Sales' : 'Start Free Trial'}
              </button>

              <div className="space-y-4">
                <div className="text-sm font-semibold text-white/80 mb-3">
                  Everything in {plan.name}:
                </div>
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-cyan-400" />
                    </div>
                    <span className="text-white/70 text-sm">{feature}</span>
                  </div>
                ))}

                {plan.limitations.length > 0 && (
                  <div className="pt-4 border-t border-white/10 mt-6">
                    <div className="text-sm font-semibold text-white/60 mb-3">
                      Limitations:
                    </div>
                    {plan.limitations.map((limitation, i) => (
                      <div key={i} className="flex items-start space-x-3 mb-2">
                        <span className="text-white/50 text-sm">• {limitation}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Frequently Asked <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Questions</span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 animate-slideUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-full blur-3xl"></div>

            <div className="relative">
              <h2 className="text-3xl font-bold text-white mb-4">
                Still Have Questions?
              </h2>
              <p className="text-white/70 mb-8 max-w-2xl mx-auto">
                Our team is here to help you find the perfect plan for your business
              </p>
              <button className="group inline-flex items-center space-x-2 px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
                <span className="text-white font-semibold">Contact Sales</span>
                <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
