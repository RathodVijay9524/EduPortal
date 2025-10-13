import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { selectUser, logout } from '../../store/slices/authSlice';
import { Bell, LogOut, Settings, User } from 'lucide-react';

const StudentNavbar: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <nav className="fixed top-0 left-64 right-0 h-16 bg-white  border-b border-gray-100 z-40">
      <div className="flex items-center justify-between h-full px-8">
        {/* Left side - Page title */}
        <div className="flex items-center space-x-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Student Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
              Welcome back, {user?.name || user?.fullName || user?.username}
            </p>
          </div>
        </div>

        {/* Right side - User menu */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-3 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all duration-300 group">
            <Bell className="w-6 h-6" />
            <div className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">5</span>
            </div>
          </button>

          {/* User info */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {(user?.name || user?.fullName || user?.username || 'S').charAt(0).toUpperCase()}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-gray-800">
                {user?.name || user?.fullName || user?.username}
              </p>
              <p className="text-xs text-gray-500">Student</p>
            </div>
          </div>

          {/* Settings */}
          <button 
            onClick={() => navigate('/student/settings')}
            className="p-3 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all duration-300"
          >
            <Settings className="w-6 h-6" />
          </button>

          {/* Logout */}
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-3 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-300"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden md:block text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default StudentNavbar;
