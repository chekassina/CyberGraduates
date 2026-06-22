import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Choose the plan that fits your career goals. Join for free or upgrade for unlimited access to premium content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Free Plan */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Basic</h3>
            <p className="text-slate-500 text-sm mb-6">For individuals getting started.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-slate-900">$0</span>
              <span className="text-slate-500">/ forever</span>
            </div>
            <Link to="/register" className="block w-full text-center py-3 px-4 bg-slate-100 text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition mb-8">
              Get Started
            </Link>
            <ul className="space-y-4">
              {['Access to free courses', 'Community forum access', 'Basic profile', 'Limited resource downloads'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro Plan */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 relative shadow-2xl transform md:-translate-y-4">
            <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              MOST POPULAR
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
            <p className="text-slate-400 text-sm mb-6">For serious learners and professionals.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">$19</span>
              <span className="text-slate-400">/ month</span>
            </div>
            <Link to="/register" className="block w-full text-center py-3 px-4 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-500 transition mb-8 shadow-lg shadow-primary-500/20">
              Start Free Trial
            </Link>
            <ul className="space-y-4">
              {['All premium courses', 'Unlimited certificates', 'Exclusive live webinars', 'Advanced technical resources', 'Private Discord channels', 'Job board access'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-primary-400 shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Enterprise</h3>
            <p className="text-slate-500 text-sm mb-6">For teams and entire organizations.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-slate-900">Custom</span>
            </div>
            <Link to="/request-consultation" className="block w-full text-center py-3 px-4 bg-slate-100 text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition mb-8">
              Contact Sales
            </Link>
            <ul className="space-y-4">
              {['Everything in Pro', 'Custom learning paths', 'Dedicated success manager', 'Team analytics dashboard', 'Invoice billing', 'SSO Integration'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
