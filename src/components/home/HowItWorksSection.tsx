import { Upload, Brain, Zap, TrendingUp } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: 'Connect Your Accounts',
      description: 'Securely link your advertising accounts from Google Ads, Meta, LinkedIn, and other platforms in minutes.',
      step: '01',
    },
    {
      icon: Brain,
      title: 'AI Analyzes Everything',
      description: 'Our AI performs comprehensive audits, analyzing campaigns, creatives, budgets, and identifying opportunities.',
      step: '02',
    },
    {
      icon: Zap,
      title: 'Automatic Optimization',
      description: 'Ryze autonomously implements optimizations 24/7, adjusting bids, budgets, and targeting in real-time.',
      step: '03',
    },
    {
      icon: TrendingUp,
      title: 'Watch Performance Soar',
      description: 'Track your improved ROAS, reduced costs, and increased conversions through intuitive dashboards and reports.',
      step: '04',
    },
  ];

  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-fadeIn">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            How <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Ryze</span> Works
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Get started in minutes and let AI do the heavy lifting
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-slideUp"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-500 h-full">
                  <div className="absolute top-0 right-8 -translate-y-1/2">
                    <div className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent opacity-20 group-hover:opacity-40 transition-opacity">
                      {step.step}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-white/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-8 -translate-y-1/2 z-20">
                    <div className="w-full h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
