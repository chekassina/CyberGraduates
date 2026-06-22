import { motion } from 'motion/react';
import { Target, Eye, Heart, Globe2, Network, Shield } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-24 bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">About CyberGraduates</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            We are building the future skills university for Africa, empowering millions 
            with the digital tools needed to thrive in the modern economy.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To be the premier digital skills accelerator for Africa, closing the technology gap 
              and creating a continent of creators, innovators, and global digital leaders.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To provide accessible, high-quality, and job-ready education in AI, Technology, 
              Business, and Tourism to empower individuals and organizations forward.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide everything we do.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe2, title: 'Impact First', desc: 'We measure success by the real-world outcomes and career growth of our learners.' },
              { icon: Network, title: 'Community Driven', desc: 'We believe learning is a collective journey. We foster collaboration over competition.' },
              { icon: Shield, title: 'Excellence', desc: 'We deliver world-class curriculum that rivals any top tier global university.' },
            ].map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="w-16 h-16 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mx-auto mb-6">
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                <p className="text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Why Africa */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-600 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-16 text-white flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Africa?</h2>
              <p className="text-primary-100 text-lg mb-8 leading-relaxed">
                Africa has the youngest population in the world. By equipping this generation 
                with AI, digital marketing, cybersecurity, and tech capabilities, we are not just 
                solving unemployment—we are building the next engine of global economic growth.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-bold mb-2">1.2B</div>
                  <div className="text-primary-200 text-sm">Youth Population</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">80%</div>
                  <div className="text-primary-200 text-sm">Mobile Penetration</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 min-h-[400px] bg-[url('https://images.unsplash.com/photo-1542887800-faca0261c9e1?w=1200&q=80')] bg-cover bg-center">
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
