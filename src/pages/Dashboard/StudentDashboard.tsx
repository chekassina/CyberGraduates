import { Link } from 'react-router-dom';
import { PlayCircle, Award, Calendar, CheckCircle, Clock, BookOpen, Settings, Users } from 'lucide-react';

export default function StudentDashboard() {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, Alex!</h1>
            <p className="text-gray-600 mt-1">You're making great progress. Keep it up.</p>
          </div>
          <Link to="/profile" className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-500 shadow-sm">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="Profile" className="w-full h-full object-cover" />
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Courses in Progress', value: '3', icon: BookOpen, color: 'text-blue-600 bg-blue-100' },
            { label: 'Completed Courses', value: '7', icon: CheckCircle, color: 'text-green-600 bg-green-100' },
            { label: 'Certificates Earned', value: '4', icon: Award, color: 'text-amber-600 bg-amber-100' },
            { label: 'Hours Learned', value: '42h', icon: Clock, color: 'text-purple-600 bg-purple-100' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Continue Learning */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
                <Link to="/courses" className="text-sm font-medium text-primary-600 hover:underline">View all</Link>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 items-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition cursor-pointer">
                <div className="w-full relative sm:w-48 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80" alt="Course" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition">
                    <PlayCircle className="w-10 h-10 text-white opacity-80 shadow-lg" />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="text-xs font-bold text-primary-600 mb-1">AI & AUTOMATION</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Build an AI Marketing Engine</h3>
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>Module 4: Prompt Engineering</span>
                    <span>65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Assignments & Quizzes */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Pending Assignments</h2>
              <ul className="space-y-4">
                {[
                  { title: 'Draft a GPT-4 Prompt Sequence', course: 'AI Marketing', due: 'Tomorrow, 11:59 PM', type: 'Assignment' },
                  { title: 'Hospitality Tech Stack Quiz', course: 'Tourism Management', due: 'In 3 days', type: 'Quiz' },
                ].map((item, i) => (
                  <li key={i} className="flex justify-between items-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition">
                    <div className="flex gap-4 items-center">
                      <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{item.title}</h4>
                        <p className="text-sm text-gray-500">{item.course}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-gray-100 text-gray-600 mb-1">{item.type}</span>
                      <p className="text-xs text-rose-600 font-medium">{item.due}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Learning Calendar */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary-500" /> Upcoming Live Classes
              </h2>
              <div className="space-y-4">
                <div className="pl-4 border-l-2 border-primary-500">
                  <p className="text-sm text-gray-500 mb-1">Today, 2:00 PM</p>
                  <p className="font-semibold text-gray-900">Q&A: Scaling AI Workflows</p>
                </div>
                <div className="pl-4 border-l-2 border-transparent">
                  <p className="text-sm text-gray-500 mb-1">Wed, 10:00 AM</p>
                  <p className="font-semibold text-gray-900">Tourism Trends 2026</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h2>
              <ul className="space-y-2">
                <li><Link to="/certificates" className="flex items-center gap-3 text-gray-600 hover:text-primary-600 font-medium p-2 rounded -mx-2 hover:bg-primary-50"><Award className="w-5 h-5"/> My Certificates</Link></li>
                <li><Link to="/community" className="flex items-center gap-3 text-gray-600 hover:text-primary-600 font-medium p-2 rounded -mx-2 hover:bg-primary-50"><Users className="w-5 h-5"/> Community Forum</Link></li>
                <li><Link to="/settings" className="flex items-center gap-3 text-gray-600 hover:text-primary-600 font-medium p-2 rounded -mx-2 hover:bg-primary-50"><Settings className="w-5 h-5"/> Profile Settings</Link></li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
