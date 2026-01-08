import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Ryze transformed our advertising workflow completely. Account audits that used to take days now take hours. The AI insights are incredibly accurate and actionable.",
      author: "Sarah Chen",
      role: "Head of Marketing",
      company: "TechFlow Solutions",
      rating: 5,
      metric: "5x faster audits",
    },
    {
      quote: "We increased our ROAS by 63% within the first month. The autonomous optimization works flawlessly, and the AI creative analysis has helped us craft better ads.",
      author: "Michael Rodriguez",
      role: "Performance Marketing Lead",
      company: "GrowthLabs",
      rating: 5,
      metric: "+63% ROAS",
    },
    {
      quote: "The AI analyst chatbot is like having an expert on-call 24/7. It answers complex questions about our campaigns instantly and suggests optimizations we never would have found.",
      author: "Emily Watson",
      role: "Digital Marketing Director",
      company: "Innovate Commerce",
      rating: 5,
      metric: "24/7 optimization",
    },
  ];

  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Trusted by <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Top Marketers</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            See what our customers say about transforming their ad performance with Ryze
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-500 animate-slideUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <Quote className="w-10 h-10 text-cyan-400/30" />
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                    ))}
                  </div>
                </div>

                <p className="text-white/80 leading-relaxed mb-8 text-lg">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white mb-1">{testimonial.author}</div>
                    <div className="text-sm text-white/60">{testimonial.role}</div>
                    <div className="text-sm text-cyan-400">{testimonial.company}</div>
                  </div>

                  <div className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30">
                    <div className="text-sm font-semibold text-cyan-400 whitespace-nowrap">
                      {testimonial.metric}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
