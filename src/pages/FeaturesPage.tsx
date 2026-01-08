import { Bot, Brain, BarChart3, Zap, Target, Sparkles, MessageSquare, DollarSign, LineChart, Settings, Shield, Globe } from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      icon: Bot,
      title: 'Autonomous Optimization',
      description: 'AI continuously monitors and optimizes your campaigns 24/7, making real-time adjustments to maximize performance without manual intervention.',
      benefits: [
        'Automatic bid adjustments based on performance',
        'Real-time campaign optimization',
        'Predictive budget allocation',
        'Smart pause/resume functionality',
      ],
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Brain,
      title: 'AI Creative Analysis',
      description: 'Advanced AI evaluates your ad copy, visuals, and CTAs with performance scoring and actionable recommendations to improve click-through rates.',
      benefits: [
        'Creative performance scoring',
        'A/B test recommendations',
        'Copy optimization suggestions',
        'Visual asset analysis',
      ],
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: BarChart3,
      title: 'Smart Account Audits',
      description: 'Comprehensive account audits in minutes that identify wasted spend, structural issues, and optimization opportunities across all campaigns.',
      benefits: [
        '5x faster than manual audits',
        'Identify wasted ad spend',
        'Structural issue detection',
        'Prioritized action items',
      ],
      color: 'from-cyan-500 to-blue-400',
    },
    {
      icon: Zap,
      title: 'Intelligent Budget Allocation',
      description: 'Automatically shift budgets between campaigns based on real-time performance data and predictive analytics to maximize ROI.',
      benefits: [
        'Dynamic budget reallocation',
        'Performance-based distribution',
        'Wasteful spend elimination',
        'ROI optimization',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Target,
      title: 'Multi-Channel Support',
      description: 'Manage campaigns across Google Ads, Meta, LinkedIn, Amazon, Reddit, and X from a single unified platform with consistent optimization.',
      benefits: [
        'Unified dashboard for all platforms',
        'Cross-channel insights',
        'Consistent optimization rules',
        'Centralized reporting',
      ],
      color: 'from-cyan-400 to-blue-600',
    },
    {
      icon: MessageSquare,
      title: 'AI Analyst Assistant',
      description: 'Ask natural language questions and get instant, data-driven answers about your campaign performance with actionable recommendations.',
      benefits: [
        'Natural language queries',
        'Instant performance insights',
        'Actionable recommendations',
        'Historical trend analysis',
      ],
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: DollarSign,
      title: 'ROAS Prediction',
      description: 'Machine learning models predict future ROAS based on historical data and current trends, helping you make informed budget decisions.',
      benefits: [
        'Predictive ROAS modeling',
        'Budget forecasting',
        'Performance projections',
        'Revenue impact estimates',
      ],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: LineChart,
      title: 'Advanced Analytics',
      description: 'Deep-dive analytics with custom reports, cohort analysis, and attribution modeling to understand what drives your success.',
      benefits: [
        'Custom report builder',
        'Cohort analysis',
        'Multi-touch attribution',
        'Conversion path insights',
      ],
      color: 'from-blue-500 to-cyan-400',
    },
    {
      icon: Settings,
      title: 'Automated Rules',
      description: 'Set custom automation rules that trigger actions based on performance metrics, time of day, budget thresholds, and more.',
      benefits: [
        'Custom rule creation',
        'Performance-based triggers',
        'Scheduled automations',
        'Alert notifications',
      ],
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Shield,
      title: 'Brand Safety',
      description: 'AI-powered brand safety controls ensure your ads never appear in inappropriate contexts, protecting your brand reputation.',
      benefits: [
        'Negative keyword suggestions',
        'Placement exclusions',
        'Content monitoring',
        'Competitor tracking',
      ],
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Globe,
      title: 'Global Campaign Management',
      description: 'Manage campaigns across multiple regions and languages with localization support and geo-specific optimization strategies.',
      benefits: [
        'Multi-language support',
        'Geo-targeting optimization',
        'Currency conversion',
        'Regional insights',
      ],
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Sparkles,
      title: 'Creative Generation',
      description: 'AI-powered creative generation suggests new ad copy and variations based on top performers, accelerating your creative workflow.',
      benefits: [
        'AI copy generation',
        'Creative variations',
        'Performance-based suggestions',
        'Multi-format support',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/80">Complete Feature Set</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Scale Your Advertising
            </span>
          </h1>

          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Comprehensive AI-powered features designed to automate, optimize, and scale your advertising campaigns across all major platforms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-500 animate-slideUp"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>

                <p className="text-white/60 leading-relaxed mb-6">
                  {feature.description}
                </p>

                <div className="space-y-3">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                      </div>
                      <span className="text-white/70 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl"></div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Experience All Features?
            </h2>
            <p className="text-white/70 mb-8 max-w-2xl mx-auto">
              Start your 14-day free trial and discover how Ryze can transform your advertising performance
            </p>
            <button className="group relative px-8 py-4 rounded-full overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105">
              <span className="relative flex items-center space-x-2 text-white font-semibold">
                <span>Start Free Trial</span>
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
