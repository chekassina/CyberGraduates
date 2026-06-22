import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, PlayCircle, Users, Globe2, Award, Building2, 
  Cpu, Briefcase, Map, ShieldCheck, Play 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary-600"></span>
                The Future Skills University for Africa
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
                Master the tools of <br className="hidden md:block"/>
                <span className="text-primary-600">tomorrow, today.</span>
              </h1>
              <p className="text-lg text-slate-500 max-w-lg mb-8 leading-relaxed">
                Join thousands of learners across Africa transforming their careers with expert-led courses in AI, Business, Tech, and Tourism.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses" className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-xl">
                  Start Learning Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <button className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-xl font-bold hover:bg-slate-50 transition">
                  <PlayCircle className="w-5 h-5 text-slate-500" />
                  Watch Demo
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:flex items-center justify-center p-10 bg-slate-50 rounded-2xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.05)_0%,transparent_70%)] rounded-2xl"></div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative z-10 w-full border border-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                  alt="Students learning" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl animate-bounce-slow">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">10,000+</p>
                    <p className="text-sm text-gray-500 font-medium">Active Learners</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Indicators & Ribbons */}
      <section className="bg-slate-900 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            <div className="w-full lg:w-1/3 flex flex-col">
              <span className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-4">Our Footprint</span>
              <div className="flex justify-between items-end mr-8">
                <div><p className="text-white font-bold text-2xl lg:text-3xl">50k+</p><p className="text-slate-500 text-[10px] uppercase font-bold mt-1">Learners</p></div>
                <div><p className="text-white font-bold text-2xl lg:text-3xl">25+</p><p className="text-slate-500 text-[10px] uppercase font-bold mt-1">Countries</p></div>
                <div><p className="text-white font-bold text-2xl lg:text-3xl">200+</p><p className="text-slate-500 text-[10px] uppercase font-bold mt-1">Certificates</p></div>
              </div>
            </div>
            
            <div className="w-full lg:w-2/3 flex flex-col sm:flex-row items-start sm:items-center justify-between lg:pl-12 border-t lg:border-t-0 lg:border-l border-slate-800 pt-8 lg:pt-0 gap-8">
               <div className="flex flex-col gap-3">
                  <span className="text-slate-400 text-xs uppercase tracking-widest font-bold">Course Categories</span>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 rounded-md bg-white/10 text-white text-xs border border-white/10">AI & Automation</span>
                    <span className="px-3 py-1.5 rounded-md bg-white/10 text-white text-xs border border-white/10">Tourism & Hospitality</span>
                    <span className="px-3 py-1.5 rounded-md bg-white/10 text-white text-xs border border-white/10">Cybersecurity</span>
                    <span className="px-3 py-1.5 rounded-md bg-white/10 text-white text-xs border border-white/10">Digital Marketing</span>
                  </div>
               </div>
               <div className="text-left sm:text-right hidden sm:block">
                 <p className="text-slate-500 text-[10px] mb-3 uppercase font-bold tracking-widest">Official Partners</p>
                 <div className="flex gap-4 opacity-50 grayscale contrast-125">
                   <div className="w-8 h-8 rounded-sm shrink-0 flex items-center justify-center bg-white"><Building2 className="w-4 h-4 text-slate-900" /></div>
                   <div className="w-8 h-8 rounded-sm shrink-0 flex items-center justify-center bg-white"><Users className="w-4 h-4 text-slate-900" /></div>
                   <div className="w-8 h-8 rounded-sm shrink-0 flex items-center justify-center bg-white"><Award className="w-4 h-4 text-slate-900" /></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore Top Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Discover courses designed by industry experts to give you the skills you need to succeed in the digital economy.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'AI & Automation', path: 'ai', icon: Cpu, color: 'bg-indigo-50 text-indigo-600' },
              { title: 'Tourism & Hospitality', path: 'tourism', icon: Map, color: 'bg-emerald-50 text-emerald-600' },
              { title: 'Business & Entrepreneurship', path: 'business', icon: Briefcase, color: 'bg-amber-50 text-amber-600' },
              { title: 'Cybersecurity', path: 'cybersecurity', icon: ShieldCheck, color: 'bg-purple-50 text-purple-600' },
            ].map((cat, idx) => (
              <Link key={idx} to={`/${cat.path}`} className="group p-6 rounded-2xl border border-slate-100 hover:border-primary-200 bg-slate-50/50 hover:bg-white flex flex-col justify-between transition-colors relative overflow-hidden">
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${cat.color} shrink-0`}>
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{cat.title}</h3>
                  <p className="text-slate-500 text-sm mb-4">Master foundational concepts.</p>
                </div>
                <div className="flex items-center text-primary-600 font-medium text-sm group-hover:gap-2 transition-all">
                  Explore <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -ml-2 group-hover:ml-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Courses</h2>
              <p className="text-gray-600 max-w-xl">Join our most highly-rated programs and start transforming your career today.</p>
            </div>
            <Link to="/courses" className="hidden md:flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700">
              View All Courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'AI Marketing Engineering',
                category: 'AI & Automation',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
                rating: '4.9',
                students: '1.2k',
                price: '$49.99'
              },
              {
                title: 'Digital Tourism Management',
                category: 'Tourism & Hospitality',
                image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
                rating: '4.8',
                students: '850',
                price: '$59.99'
              },
              {
                title: 'Cybersecurity Fundamentals',
                category: 'Cybersecurity',
                image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
                rating: '4.9',
                students: '2.1k',
                price: '$39.99'
              }
            ].map((course, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="relative aspect-video overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900">
                    {course.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">⭐ {course.rating}</span>
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {course.students}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2">{course.title}</h3>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xl font-bold text-primary-600">{course.price}</span>
                    <Link to={`/course/${idx + 1}`} className="text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors">
                      Course Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to accelerate your career?</h2>
          <p className="text-primary-100 text-lg mb-10 max-w-2xl mx-auto">
            Join the continent's fastest-growing digital skills platform and take the next step in your professional journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition shadow-xl shadow-gray-900/10">
              Get Started for Free
            </Link>
            <Link to="/corporate" className="border-2 border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition">
              Explore Corporate Training
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
