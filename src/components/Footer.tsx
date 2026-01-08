import { Sparkles, X, Linkedin, Github, Mail } from 'lucide-react';

type Page = 'home' | 'features' | 'pricing';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const footerLinks = {
    product: [
      { label: 'Features', page: 'features' as Page },
      { label: 'Pricing', page: 'pricing' as Page },
      { label: 'Integrations', page: 'features' as Page },
    ],
    company: [
      { label: 'About', page: 'home' as Page },
      { label: 'Blog', page: 'home' as Page },
      { label: 'Careers', page: 'home' as Page },
    ],
    resources: [
      { label: 'Documentation', page: 'home' as Page },
      { label: 'Help Center', page: 'home' as Page },
      { label: 'Contact', page: 'home' as Page },
    ],
  };

  const socialLinks = [
    { icon: X, label: 'X' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Github, label: 'GitHub' },
    { icon: Mail, label: 'Email' },
  ];

  return (
    <footer className="relative mt-32 border-t border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 group mb-4"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg blur-lg opacity-50"></div>
                <div className="relative bg-gradient-to-r from-cyan-400 to-blue-500 p-2 rounded-lg">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Ryze
              </span>
            </button>

            <p className="text-white/60 text-sm mb-6 max-w-sm">
              Autonomous AI platform that transforms your advertising campaigns with 24/7 optimization and intelligent insights.
            </p>

            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <button
                  key={social.label}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-cyan-400 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-white/60 hover:text-cyan-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-white/60 hover:text-cyan-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-white/60 hover:text-cyan-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/40 text-sm">
            © 2026 Ryze AI. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <button className="text-white/40 hover:text-white text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-white/40 hover:text-white text-sm transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
