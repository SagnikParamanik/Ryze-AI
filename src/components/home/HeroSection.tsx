import { ArrowRight, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Mouse Glow */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 211, 238, 0.15), transparent 40%)`,
        }}
      />

      {/* Floating Blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8 animate-fadeIn">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/80">
              Autonomous AI Advertising Platform
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Transform Your Ads with
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent animate-gradient">
              AI-Powered Precision
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Ryze autonomously optimizes your advertising campaigns 24/7 across
            Google Ads, Meta, LinkedIn, and more. Boost ROAS by up to 63% with
            intelligent automation.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="group relative px-8 py-4 rounded-full overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105">
              <span className="relative flex items-center space-x-2 text-white font-semibold">
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button className="group px-8 py-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
              <span className="flex items-center space-x-2 text-white font-semibold">
                <span>Book a Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
            {[
              { icon: Zap, label: '5x Faster', detail: 'Account Audits' },
              { icon: TrendingUp, label: '+63%', detail: 'Better ROAS' },
              { icon: Sparkles, label: '24/7', detail: 'AI Optimization' },
            ].map((stat, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 animate-slideUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <stat.icon className="w-8 h-8 text-cyan-400 mb-3 mx-auto" />
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-white/60">
                    {stat.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 pointer-events-none" />

          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-3xl opacity-20 animate-pulse" />

            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl p-2 shadow-2xl">
              {/* ✅ MODERN DASHBOARD */}
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-white font-semibold text-sm">
                      AI Campaign Dashboard
                    </h3>
                    <p className="text-white/50 text-xs">
                      Autonomous Optimization Active
                    </p>
                  </div>
                  <div className="px-3 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-400">
                    Live
                  </div>
                </div>

                {/* KPIs */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: 'ROAS', value: '+63%' },
                    { label: 'CTR', value: '4.9%' },
                    { label: 'Spend', value: '$12.4k' },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-white/5 border border-white/10 p-4 hover:border-cyan-400/40 transition-all"
                    >
                      <div className="text-white/50 text-xs">
                        {stat.label}
                      </div>
                      <div className="text-white text-xl font-bold mt-1">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Graph */}
                <div className="relative h-28 rounded-xl bg-white/5 border border-white/10 p-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl" />
                  <div className="relative flex items-end h-full gap-2">
                    {[45, 60, 55, 75, 70, 90, 85].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-md bg-gradient-to-t from-cyan-500 to-blue-600"
                      />
                    ))}
                  </div>
                </div>
              </div>
              {/* END DASHBOARD */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
