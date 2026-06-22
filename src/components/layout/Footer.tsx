import { Link } from 'react-router-dom';
import { BookOpen, Facebook, Linkedin, Youtube, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary-500 text-white p-2 rounded-lg">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Cyber<span className="text-primary-400">Graduates</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 max-w-sm">
              The Future Skills University for Africa. Empowering the next generation of digital leaders and innovators.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Company</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-white text-sm transition-colors">Careers</Link></li>
              <li><Link to="/partners" className="text-gray-400 hover:text-white text-sm transition-colors">Partners</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Learning</h3>
            <ul className="space-y-3">
              <li><Link to="/courses" className="text-gray-400 hover:text-white text-sm transition-colors">Courses</Link></li>
              <li><Link to="/learning-paths" className="text-gray-400 hover:text-white text-sm transition-colors">Learning Paths</Link></li>
              <li><Link to="/certificates" className="text-gray-400 hover:text-white text-sm transition-colors">Certificates</Link></li>
              <li><Link to="/success-stories" className="text-gray-400 hover:text-white text-sm transition-colors">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Business</h3>
            <ul className="space-y-3">
              <li><Link to="/corporate" className="text-gray-400 hover:text-white text-sm transition-colors">Corporate Training</Link></li>
              <li><Link to="/instructor" className="text-gray-400 hover:text-white text-sm transition-colors">Become an Instructor</Link></li>
              <li><Link to="/events" className="text-gray-400 hover:text-white text-sm transition-colors">Events & Workshops</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Resources</h3>
            <ul className="space-y-3">
              <li><Link to="/blog" className="text-gray-400 hover:text-white text-sm transition-colors">Blog</Link></li>
              <li><Link to="/community" className="text-gray-400 hover:text-white text-sm transition-colors">Community</Link></li>
              <li><Link to="/support" className="text-gray-400 hover:text-white text-sm transition-colors">Help Center / FAQs</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex space-x-6 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
            <Link to="/privacy" className="hover:text-primary-400 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-primary-400 transition-colors">Terms</Link>
            <Link to="/cookies" className="hover:text-primary-400 transition-colors">Cookies</Link>
          </div>
          <p className="text-[10px] text-gray-500 font-medium uppercase tracking-tighter">
            © {new Date().getFullYear()} CyberGraduates Africa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
