import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Calendar, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <GraduationCap size={32} className="text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">SchoolManager</span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Modern School Management
              <span className="block text-blue-600 mt-2">Made Simple</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Streamline your school operations with our comprehensive SaaS platform. 
              Manage students, teachers, attendance, grades, and more - all in one place.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-lg transition-all shadow-lg hover:shadow-xl"
              >
                Start Free Trial
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-semibold text-lg transition-all"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-blue-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Multi-Portal Access</h3>
              <p className="text-gray-600">
                Separate portals for students, teachers, parents, and administrators with role-based permissions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="text-green-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Academic Management</h3>
              <p className="text-gray-600">
                Manage classes, subjects, assignments, exams, and grades seamlessly with real-time updates.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="text-purple-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Attendance Tracking</h3>
              <p className="text-gray-600">
                Mark and track student attendance daily with automated reports and notifications.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Analytics & Reports</h3>
              <p className="text-gray-600">
                Comprehensive dashboards and reports to make data-driven decisions for your school.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="text-red-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Secure & Reliable</h3>
              <p className="text-gray-600">
                Enterprise-grade security with multi-tenant architecture ensuring data privacy.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
              <div className="w-14 h-14 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-indigo-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Fast & Efficient</h3>
              <p className="text-gray-600">
                Lightning-fast performance with modern technology stack and optimized workflows.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need to Run Your School</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed specifically for educational institutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">For School Administrators</h3>
              <div className="space-y-4">
                {[
                  'Manage students, teachers, and staff',
                  'Create and organize classes and subjects',
                  'Track attendance and generate reports',
                  'Manage fees and payment collection',
                  'Schedule exams and publish results',
                  'Monitor academic performance',
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-green-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-12 text-white shadow-2xl">
              <Globe size={64} className="text-white mb-6" />
              <h4 className="text-2xl font-bold mb-4">Multi-Tenant SaaS Platform</h4>
              <p className="text-blue-100 text-lg mb-6">
                Each school gets its own secure, isolated environment with complete data privacy and customization options.
              </p>
              <ul className="space-y-3 text-blue-50">
                <li>✓ Unlimited users per school</li>
                <li>✓ Real-time synchronization</li>
                <li>✓ Mobile responsive design</li>
                <li>✓ 24/7 support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your School Management?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of schools already using SchoolManager to streamline their operations.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 font-semibold text-lg transition-all shadow-lg"
            >
              Start Free Trial
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 font-semibold text-lg transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap size={28} />
                <span className="text-xl font-bold">SchoolManager</span>
              </div>
              <p className="text-gray-400 text-sm">
                Modern school management platform for the digital age.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>© 2025 SchoolManager. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
