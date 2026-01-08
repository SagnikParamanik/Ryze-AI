import { Check, ArrowRight } from 'lucide-react';

type Page = 'home' | 'features' | 'pricing';

interface PricingTeaserProps {
  onNavigate: (page: Page) => void;
}

export default function PricingTeaser({ onNavigate }: PricingTeaserProps) {
  const plans = [
    {
      name: 'Starter',
      price: '299',
      description: 'Perfect for small businesses',
      features: [
        'Up to 3 ad accounts',
        'Basic AI optimization',
        'Weekly performance reports',
        'Email support',
      ],
    },
    {
      name: 'Professional',
      price: '799',
      description: 'For growing marketing teams',
      features: [
        'Up to 10 ad accounts',
        'Advanced AI optimization',
        'Daily performance reports',
        'Priority support',
        'AI Analyst Assistant',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        'Unlimited ad accounts',
        'Full AI automation',
        'Real-time reporting',
        'Dedicated account manager',
        'Custom integrations',
      ],
    },
  ];

  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Simple, <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Transparent Pricing</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl backdrop-blur-sm border transition-all duration-500 animate-slideUp ${
                plan.popular
                  ? 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-400/50 scale-105'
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

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-white/60 text-sm mb-6">{plan.description}</p>
                <div className="flex items-end justify-center mb-2">
                  {plan.price !== 'Custom' && (
                    <span className="text-2xl text-white/60 font-semibold">$</span>
                  )}
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  {plan.price !== 'Custom' && (
                    <span className="text-white/60 ml-2">/month</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-cyan-400" />
                    </div>
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('pricing')}
            className="group inline-flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span className="font-semibold">View detailed pricing</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
