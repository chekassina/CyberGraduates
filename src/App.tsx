/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CorporateTraining from './pages/CorporateTraining';
import StudentDashboard from './pages/Dashboard/StudentDashboard';
import PlaceholderPage from './pages/PlaceholderPage';
import Login from './pages/Login';
import RequestConsultation from './pages/RequestConsultation';
import Resources from './pages/Resources';
import Community from './pages/Community';
import Pricing from './pages/Pricing';
import CategoryLandingPage from './pages/CategoryLandingPage';
import CourseDetails from './pages/CourseDetails';
import { Cpu, Map, Briefcase, TrendingUp, ShieldCheck, Code } from 'lucide-react';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="courses" element={<Courses />} />
          <Route path="course/:id" element={<CourseDetails />} />
          <Route path="corporate" element={<CorporateTraining />} />
          
          {/* Dashboard specific routes could have their own layout, but placing here for simplicity */}
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="login" element={<Login />} />
          <Route path="request-consultation" element={<RequestConsultation />} />
          <Route path="resources" element={<Resources />} />
          <Route path="community" element={<Community />} />
          <Route path="pricing" element={<Pricing />} />
          
          {/* Other mocked pages */}
          <Route path="learning-paths" element={<PlaceholderPage title="Learning Paths" />} />
          <Route path="instructor" element={<PlaceholderPage title="Become an Instructor" />} />
          <Route path="success-stories" element={<PlaceholderPage title="Success Stories" />} />
          <Route path="blog" element={<PlaceholderPage title="Blog" />} />
          <Route path="events" element={<PlaceholderPage title="Events" />} />
          <Route path="support" element={<PlaceholderPage title="Support" />} />
          <Route path="contact" element={<PlaceholderPage title="Contact" />} />
          <Route path="register" element={<PlaceholderPage title="Register" />} />
          
          {/* Course categories mapped dynamically */}
          <Route path="ai" element={<CategoryLandingPage categoryName="AI & Automation" description="Master the tools of generative AI, prompt engineering, and automation scaling." colorClass="bg-indigo-50" icon={Cpu} />} />
          <Route path="tourism" element={<CategoryLandingPage categoryName="Tourism & Hospitality" description="Digital transformation and modern marketing for Africa's travel and hospitality sector." colorClass="bg-emerald-50" icon={Map} />} />
          <Route path="business" element={<CategoryLandingPage categoryName="Business & Entrepreneurship" description="Launch, scale, and manage modern digital ventures with proven frameworks." colorClass="bg-amber-50" icon={Briefcase} />} />
          <Route path="marketing" element={<CategoryLandingPage categoryName="Digital Marketing" description="Data-driven marketing, growth hacking, and audience monetization." colorClass="bg-rose-50" icon={TrendingUp} />} />
          <Route path="cybersecurity" element={<CategoryLandingPage categoryName="Cybersecurity" description="Secure network architectures, threat mitigation, and enterprise data protection." colorClass="bg-purple-50" icon={ShieldCheck} />} />
          <Route path="software" element={<CategoryLandingPage categoryName="Software Development" description="Full-stack engineering, cloud architecture, and modern application design." colorClass="bg-blue-50" icon={Code} />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
