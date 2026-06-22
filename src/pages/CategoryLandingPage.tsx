import { ArrowRight, BookOpen, Clock, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CategoryLandingPageProps {
  categoryName: string;
  description: string;
  colorClass: string;
  icon: React.ElementType;
}

export default function CategoryLandingPage({ categoryName, description, colorClass, icon: Icon }: CategoryLandingPageProps) {
  
  // Dummy courses tailored to the category
  const categoryCourses = [
    { title: `Introduction to ${categoryName}`, level: 'Beginner', duration: '4 weeks', students: '2.4k', price: 'Free', rating: 4.8, image: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80` },
    { title: `Advanced ${categoryName} Strategies`, level: 'Advanced', duration: '8 weeks', students: '1.2k', price: '$49', rating: 4.9, image: `https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80` },
    { title: `${categoryName} for Enterprise Managers`, level: 'Intermediate', duration: '6 weeks', students: '850', price: '$89', rating: 4.7, image: `https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80` },
    { title: `${categoryName} Tools & Technologies`, level: 'Beginner', duration: '3 weeks', students: '3.1k', price: '$29', rating: 4.6, image: `https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80` },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Category Hero */}
      <section className={`${colorClass} py-20 px-4 sm:px-6 lg:px-8 border-b border-black/5`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center justify-center p-4 bg-white/20 rounded-2xl backdrop-blur-md mb-6">
              <Icon className="w-10 h-10 text-slate-900" />
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-slate-900 mb-6">
              {categoryName}
            </h1>
            <p className="text-lg md:text-xl text-slate-800 max-w-2xl opacity-90 mb-8 inline-block">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-xl">
                Explore Courses
              </button>
            </div>
          </div>
          <div className="flex-1 hidden lg:flex justify-center">
            <div className="w-full max-w-md bg-white/20 backdrop-blur-sm border border-white/30 rounded-3xl p-8 shadow-2xl">
              <h3 className="font-bold text-slate-900 mb-4 text-xl">Top Skills You'll Learn</h3>
              <ul className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <li key={i} className="flex items-center gap-3 bg-white/40 p-3 rounded-lg text-slate-900 font-medium">
                    <CheckCircleIcon className="w-5 h-5 opacity-70" />
                    Practical applied {categoryName.toLowerCase()} techniques
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses List */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Trending {categoryName} Courses</h2>
          <p className="text-slate-500">Curated programs designed to help you master {categoryName.toLowerCase()} and accelerate your career.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryCourses.map((course, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all flex flex-col group">
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-900 border border-slate-200/50">
                  {course.level}
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {course.students}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors line-clamp-2">{course.title}</h3>
                
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-sm font-semibold text-slate-700">{course.rating}</span>
                  </div>
                </div>
                
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xl font-bold text-slate-900">{course.price}</span>
                  <Link to={`/course/${idx + 1}`} className="flex items-center gap-1 text-primary-600 font-bold hover:text-primary-700 text-sm">
                    Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function CheckCircleIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
