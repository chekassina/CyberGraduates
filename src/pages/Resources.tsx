import { Download, FileText, Play, BookOpen } from 'lucide-react';

export default function Resources() {
  const resources = [
    { title: 'The 2026 AI Marketing Playbook', type: 'eBook', icon: BookOpen, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { title: 'Prompt Engineering Cheat Sheet', type: 'PDF Guide', icon: FileText, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    { title: 'Cybersecurity Audit Template', type: 'Template', icon: Download, color: 'text-amber-600 bg-amber-50 border-amber-100' },
    { title: 'Future of African Tourism', type: 'Webinar', icon: Play, color: 'text-rose-600 bg-rose-50 border-rose-100' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-6">
            Free Learning Resources
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Supercharge your career with our collection of free guides, templates, and recorded masterclasses designed by industry experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-xl hover:border-primary-200 transition-all group flex flex-col items-start cursor-pointer">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${resource.color}`}>
                <resource.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{resource.type}</span>
              <h3 className="text-lg font-bold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors">
                {resource.title}
              </h3>
              <div className="mt-auto pt-4 flex items-center gap-2 text-primary-600 font-bold text-sm">
                Access Resource <Download className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
