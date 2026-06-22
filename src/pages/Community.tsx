import { MessageSquare, Users, Calendar, Award } from 'lucide-react';

export default function Community() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Area */}
        <div className="bg-slate-900 rounded-3xl p-10 md:p-16 mb-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(79,70,229,0.15)_0%,transparent_70%)]"></div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6 relative z-10">
            Join the CyberGraduates Community
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg mb-8 relative z-10">
            Connect with thousands of learners, share insights, ask questions, and build your professional network across Africa.
          </p>
          <button className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-primary-500 transition shadow-lg shadow-primary-500/20 relative z-10">
            Join the Discord Server
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Live Discussions</h3>
            <p className="text-slate-500">Engage in channel-based discussions on AI, marketing, software, and more.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-6">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Study Groups & Events</h3>
            <p className="text-slate-500">Join weekly study groups and exclusive webinars hosted by our instructors.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-6">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Job Board & Networking</h3>
            <p className="text-slate-500">Discover job opportunities posted by our hiring partners and community members.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
