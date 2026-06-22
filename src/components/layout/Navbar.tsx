import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { 
      name: 'Courses', 
      path: '/courses',
      dropdown: ['AI', 'Tourism', 'Business', 'Marketing', 'Cybersecurity']
    },
    { name: 'Learning Paths', path: '/learning-paths' },
    { name: 'Corporate Training', path: '/corporate' },
    { name: 'More', path: '#', dropdown: ['Resources', 'Community', 'Pricing'] },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary-600 text-white p-2 rounded-lg">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
                CyberGraduates
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary-600 flex items-center gap-1 ${
                    location.pathname === link.path ? 'text-primary-600' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>
                
                {link.dropdown && (
                  <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left scale-95 group-hover:scale-100">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                      {link.dropdown.map(subItem => (
                        <Link
                          key={subItem}
                          to={`/${subItem.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary-600"
                          role="menuitem"
                        >
                          {subItem}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-sm font-semibold text-slate-600 px-4 py-2 hover:text-primary-600 transition-colors">
              Log in
            </Link>
            <Link to="/register" className="text-sm font-semibold text-white bg-primary-600 px-5 py-2.5 rounded-full shadow-lg shadow-primary-100 hover:bg-primary-700 transition-colors">
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 bg-white"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50 hover:text-primary-600"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="pl-6 space-y-1 pb-2">
                       {link.dropdown.map(subItem => (
                          <Link
                            key={subItem}
                            to={`/${subItem.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                            className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-primary-600"
                            onClick={() => setIsOpen(false)}
                          >
                            {subItem}
                          </Link>
                       ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 pb-2 border-t border-gray-200 flex flex-col gap-3">
                <Link to="/login" className="block w-full text-center px-4 py-2 text-base font-medium text-gray-700 bg-gray-100 rounded-md">
                  Log in
                </Link>
                <Link to="/register" className="block w-full text-center px-4 py-2 text-base font-medium text-white bg-primary-600 rounded-md">
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
