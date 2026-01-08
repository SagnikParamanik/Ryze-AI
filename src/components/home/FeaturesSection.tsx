import { Bot, Zap, BarChart3, Brain, Target, Sparkles } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Bot,
      title: 'Autonomous Optimization',
      description: 'AI continuously monitors and optimizes your campaigns 24/7, making real-time adjustments to maximize performance.',
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Brain,
      title: 'AI Creative Analysis',
      description: 'Advanced AI evaluates your ad copy, visuals, and CTAs with performance scoring and actionable recommendations.',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: BarChart3,
      title: 'Smart Account Audits',
      description: 'Identify wasted spend, structural issues, and optimization opportunities in minutes, not days.',
      color: 'from-cyan-500 to-blue-400',
    },
    {
      icon: Zap,
      title: 'Intelligent Budget Allocation',
      description: 'Automatically shift budgets between campaigns based on real-time performance data and predictive analytics.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Target,
      title: 'Multi-Channel Support',
      description: 'Manage Google Ads, Meta, LinkedIn, Amazon, Reddit, and X campaigns from a single unified platform.',
      color: 'from-cyan-400 to-blue-600',
    },
    {
      icon: Sparkles,
      title: 'AI Analyst Assistant',
      description: 'Ask natural language questions and get instant, data-driven answers about your campaign performance.',
      color: 'from-blue-400 to-cyan-400',
    },
  ];

  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/80">Powerful Features</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Dominate Your Market
            </span>
          </h2>

          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Powerful AI-driven features that work together to transform your advertising performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-500 animate-slideUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative">
                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>

                <p className="text-white/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
