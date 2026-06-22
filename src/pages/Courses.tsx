import { useState } from 'react';
import { Search, Filter, Star, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const courses = [
  { id: 1, title: 'AI Business Specialist', category: 'AI', level: 'Beginner', duration: '8 weeks', rating: 4.9, reviews: 120, price: '$49', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80' },
  { id: 2, title: 'ChatGPT Basics for Marketing', category: 'Marketing', level: 'Beginner', duration: '4 weeks', rating: 4.8, reviews: 340, price: '$29', img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80' },
  { id: 3, title: 'Cybersecurity Fundamentals', category: 'Cybersecurity', level: 'Intermediate', duration: '12 weeks', rating: 4.9, reviews: 85, price: '$89', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80' },
  { id: 4, title: 'Data Analytics with Python', category: 'Software', level: 'Advanced', duration: '10 weeks', rating: 4.7, reviews: 200, price: '$79', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' },
  { id: 5, title: 'Digital Tourism Management', category: 'Tourism', level: 'Beginner', duration: '6 weeks', rating: 4.8, reviews: 156, price: '$59', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80' },
  { id: 6, title: 'Entrepreneurship 101', category: 'Business', level: 'Beginner', duration: '5 weeks', rating: 4.6, reviews: 90, price: '$39', img: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80' }
];

const categories = ['All', 'AI', 'Tourism', 'Business', 'Marketing', 'Cybersecurity', 'Software'];

export default function Courses() {
  const [activeCat, setActiveCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = courses.filter(c => 
    (activeCat === 'All' || c.category === activeCat) &&
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Options */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Explore Courses</h1>
            <p className="text-gray-600 mt-2">Find the perfect course to advance your tech and business skills.</p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search courses..." 
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-full sm:w-64 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50">
              <Filter className="w-4 h-4" /> Filters
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors border ${
                activeCat === cat 
                  ? 'bg-primary-600 text-white border-primary-600' 
                  : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
              <div className="relative h-48">
                <img src={course.img} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 border border-gray-200/50">
                  {course.category}
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3 font-medium">
                  <span className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded">
                    {course.level}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {course.duration}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
                
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-sm font-semibold text-gray-700">{course.rating}</span>
                  </div>
                  <span className="text-sm text-gray-400">({course.reviews} reviews)</span>
                </div>
                
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">{course.price}</span>
                  <Link to={`/course/${course.id}`} className="flex items-center gap-1 text-primary-600 font-medium hover:text-primary-700">
                    Enroll <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No courses found</h3>
            <p className="text-gray-500">Try adjusting your search or category filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
