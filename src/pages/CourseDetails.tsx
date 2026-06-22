import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Users, PlayCircle, Check, Award, FileText, Globe, CheckCircle2 } from 'lucide-react';

export default function CourseDetails() {
  const { id } = useParams();
  const [enrolled, setEnrolled] = useState(false);

  // Fallback default course
  const defaultCourse = {
    title: 'Advanced Masterclass: AI & Automation for Business',
    category: 'AI & Automation',
    description: 'Master the tools of generative AI, learn how to automate mundane tasks, and scale your business operations using cutting-edge technologies and large language models.',
    rating: 4.9,
    reviews: 1240,
    students: 8500,
    duration: '8 weeks',
    level: 'Intermediate',
    language: 'English',
    price: '$49.99',
    originalPrice: '$199.99',
    instructor: {
      name: 'Dr. Sarah Kone',
      role: 'Head of AI Research at TechAfrica',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      rating: 4.9,
      courses: 4,
      students: 15400
    },
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    whatYouWillLearn: [
      'Build custom GPTs tailored to your unique business workflows',
      'Automate customer support using generative AI agents',
      'Master prompt engineering for marketing and content generation',
      'Integrate AI APIs into your existing software stack',
      'Understand the ethical implications of AI in modern business',
      'Create data analysis pipelines using code interpreter tools'
    ],
    syllabus: [
      { title: 'Module 1: Introduction to Generative AI', lessons: 4, duration: '1h 20m' },
      { title: 'Module 2: Advanced Prompt Engineering', lessons: 6, duration: '2h 15m' },
      { title: 'Module 3: Automating Business Workflows', lessons: 8, duration: '3h 40m' },
      { title: 'Module 4: Building Custom AI Agents', lessons: 5, duration: '2h 50m' },
      { title: 'Module 5: Capstone Project - AI Business Strategy', lessons: 2, duration: '1h 00m' },
    ]
  };

  const courseDatabase: Record<string, typeof defaultCourse> = {
    '1': { ...defaultCourse, title: 'AI Business Specialist', category: 'AI', price: '$49.00', originalPrice: '$149.00', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80' },
    '2': { ...defaultCourse, title: 'ChatGPT Basics for Marketing', category: 'Marketing', level: 'Beginner', duration: '4 weeks', price: '$29.00', originalPrice: '$99.00', image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1200&q=80', description: 'Leverage ChatGPT to write compelling copy, generate SEO-friendly content, and streamling your marketing workflows.', whatYouWillLearn: ['Write compelling ad copy', 'Brainstorm campaign ideas', 'Generate SEO optimized blog posts', 'Automate social media scheduling'] },
    '3': { ...defaultCourse, title: 'Cybersecurity Fundamentals', category: 'Cybersecurity', level: 'Intermediate', duration: '12 weeks', price: '$89.00', originalPrice: '$299.00', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80', description: 'Protect your enterprise networks. Learn essential cyber hygiene, penetration testing basics, and threat mitigation.', whatYouWillLearn: ['Identify network vulnerabilities', 'Implement secure enterprise architectures', 'Conduct basic penetration testing', 'Develop incident response plans'] },
    '4': { ...defaultCourse, title: 'Data Analytics with Python', category: 'Software', level: 'Advanced', duration: '10 weeks', price: '$79.00', originalPrice: '$199.00', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80' },
    '5': { ...defaultCourse, title: 'Digital Tourism Management', category: 'Tourism', level: 'Beginner', duration: '6 weeks', price: '$59.00', originalPrice: '$150.00', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80' },
    '6': { ...defaultCourse, title: 'Entrepreneurship 101', category: 'Business', level: 'Beginner', duration: '5 weeks', price: '$39.00', originalPrice: '$120.00', image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&q=80' },
  };

  const course = id && courseDatabase[id] ? courseDatabase[id] : defaultCourse;

  const handleEnroll = () => {
    setEnrolled(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner - Dark Theme */}
      <div className="bg-slate-900 text-white py-12 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-primary-500/20 text-primary-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-primary-500/30">
                {course.category}
              </span>
              <span className="flex items-center gap-1 text-sm font-medium text-slate-300">
                <Clock className="w-4 h-4" /> {course.duration}
              </span>
              <span className="flex items-center gap-1 text-sm font-medium text-slate-300">
                <Globe className="w-4 h-4" /> {course.language}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-display font-extrabold leading-tight mb-6 mt-2">
              {course.title}
            </h1>
            
            <p className="text-lg text-slate-300 mb-8 max-w-2xl leading-relaxed">
              {course.description}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
              <div className="flex items-center text-amber-400">
                <span className="text-lg font-bold mr-1">{course.rating}</span>
                <div className="flex mr-2">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-slate-400 underline decoration-slate-600 hover:text-white cursor-pointer">
                  ({course.reviews.toLocaleString()} ratings)
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <Users className="w-5 h-5 text-slate-400" />
                {course.students.toLocaleString()} students
              </div>
            </div>
            
            <div className="mt-8 flex items-center gap-4">
               <img src={course.instructor.image} alt={course.instructor.name} className="w-12 h-12 rounded-full border-2 border-slate-700 object-cover" />
               <div>
                  <p className="text-sm text-slate-400">Created by</p>
                  <p className="font-bold">{course.instructor.name}</p>
               </div>
            </div>
          </div>
          
          {/* Mobile Enroll action block (Hidden on Desktop) */}
          <div className="lg:hidden mt-8 bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-2xl">
             <div className="text-3xl font-extrabold text-white mb-2">{course.price}</div>
             <div className="text-sm text-slate-400 line-through mb-6">{course.originalPrice}</div>
             
             {!enrolled ? (
               <button onClick={handleEnroll} className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold text-lg transition shadow-lg shadow-primary-500/20 mb-4 text-center">
                 Enroll Now
               </button>
             ) : (
               <Link to="/dashboard" className="w-full block py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-lg transition shadow-lg shadow-emerald-500/20 mb-4 text-center flex items-center justify-center gap-2">
                 <CheckCircle2 className="w-5 h-5" /> Go to Dashboard
               </Link>
             )}
             
             <p className="text-xs text-center text-slate-400">30-Day Money-Back Guarantee</p>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 order-2 lg:order-1">
            {/* What you'll learn */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-10 mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.whatYouWillLearn.map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Syllabus */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Course Content</h2>
              <div className="text-sm text-slate-500 mb-4 font-medium flex items-center gap-4">
                <span>{course.syllabus.length} sections</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span>{course.syllabus.reduce((acc, curr) => acc + curr.lessons, 0)} lectures</span>
              </div>
              
              <div className="space-y-4">
                {course.syllabus.map((module, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-2xl p-5 hover:border-primary-200 transition bg-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary-50 text-primary-600 p-2 rounded-lg shrink-0">
                         <PlayCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{module.title}</h4>
                        <p className="text-sm text-slate-500 mt-1">{module.lessons} lessons</p>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg w-fit">
                      {module.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Instructor</h2>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <img src={course.instructor.image} alt={course.instructor.name} className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-slate-50" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 text-primary-600 mb-1">{course.instructor.name}</h3>
                  <p className="text-slate-600 font-medium mb-4">{course.instructor.role}</p>
                  
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Star className="w-4 h-4 text-amber-500 fill-current" />
                      <span className="font-bold">{course.instructor.rating} Instructor Rating</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Award className="w-4 h-4 text-primary-600" />
                      <span className="font-bold">{course.instructor.courses} Courses</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Users className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold">{course.instructor.students.toLocaleString()} Students</span>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 leading-relaxed text-sm">
                    Sarah is an AI implementation strategist with over 10 years of experience helping African enterprises scale through digital transformation. She previously led data science teams at top tier tech firms.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Desktop Floating Card */}
          <div className="hidden lg:block order-1 lg:order-2">
            <div className="sticky top-28 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="aspect-video relative group">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition cursor-pointer">
                  <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center">
                    <PlayCircle className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-end gap-3 mb-6">
                  <span className="text-4xl font-extrabold text-slate-900">{course.price}</span>
                  <span className="text-lg text-slate-400 line-through mb-1">{course.originalPrice}</span>
                </div>
                
                {!enrolled ? (
                  <button onClick={handleEnroll} className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-lg transition shadow-lg shadow-primary-500/20 mb-4">
                    Enroll Now
                  </button>
                ) : (
                  <Link to="/dashboard" className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-lg transition shadow-lg shadow-emerald-500/20 mb-4">
                    <CheckCircle2 className="w-5 h-5" /> Go to Dashboard
                  </Link>
                )}
                
                <p className="text-center text-xs text-slate-500 mb-8">30-Day Money-Back Guarantee</p>
                
                <div className="space-y-4">
                  <h4 className="font-bold text-slate-900">This course includes:</h4>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-center gap-3"><PlayCircle className="w-4 h-4 text-slate-400" /> {course.duration} on-demand video</li>
                    <li className="flex items-center gap-3"><FileText className="w-4 h-4 text-slate-400" /> 14 downloadable resources</li>
                    <li className="flex items-center gap-3"><Globe className="w-4 h-4 text-slate-400" /> Full lifetime access</li>
                    <li className="flex items-center gap-3"><Award className="w-4 h-4 text-slate-400" /> Certificate of completion</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
