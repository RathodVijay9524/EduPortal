import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  BarChart3,
  Settings,
  ChevronRight,
  Shield,
  Globe,
  Database,
} from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import { selectUser } from '../../store/slices/authSlice';

const SuperAdminSidebar: React.FC = () => {
  const location = useLocation();
  const user = useAppSelector(selectUser);

  const menuItems = [
    { label: 'Dashboard', path: '/super-admin/dashboard', icon: LayoutDashboard, badge: null },
    { label: 'User Management', path: '/super-admin/schools', icon: Users, badge: null },
    { label: 'Worker Management', path: '/super-admin/worker-management', icon: Building2, badge: null },
    { label: 'Role Management', path: '/super-admin/roles', icon: Shield, badge: null },
    { label: 'Analytics', path: '/super-admin/analytics', icon: BarChart3, badge: null },
    { label: 'System', path: '/super-admin/system', icon: Database, badge: '!' },
  ];

  const isActiveRoute = (path: string) => location.pathname === path;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo Header */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-gray-900 font-bold text-sm tracking-tight">EduPortal</h1>
            <p className="text-gray-500 text-xs font-medium">School Dashboard</p>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="px-5 py-3 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center font-medium text-gray-700 text-sm">
              {user?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate leading-tight">{user?.name || 'Admin'}</p>
            <p className="text-xs text-gray-500 truncate leading-tight">Super Admin</p>
          </div>
        </div>
      </div>

      {/* Navigation - Scrollable */}
      <nav className="px-3 py-3 flex-1 overflow-y-auto">
        <ul className="space-y-0.5">
          {menuItems.map(({ path, label, icon: Icon, badge }) => {
            const isActive = isActiveRoute(path);
            return (
              <li key={path}>
                <Link
                  to={path}
                  className={`
                    relative flex items-center px-3 py-2 rounded-lg transition-all duration-200 group
                    ${isActive
                      ? 'bg-gray-100/60 text-gray-900 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-gray-400 rounded-r-full"></div>
                  )}
                  
                  {/* Icon */}
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gray-700' : 'text-gray-400'}`} />
                  
                  {/* Label */}
                  <span className="ml-3 text-sm flex-1">{label}</span>
                  
                  {/* Badge */}
                  {badge && (
                    <span className={`
                      px-1.5 py-0.5 text-[10px] font-semibold rounded
                      ${badge === '!' 
                        ? 'bg-red-100 text-red-600' 
                        : badge === 'New'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-gray-100 text-gray-600'
                      }
                    `}>
                      {badge}
                    </span>
                  )}
                  
                  {/* Chevron */}
                  <ChevronRight className={`
                    w-3.5 h-3.5 transition-all duration-200
                    ${isActive 
                      ? 'text-gray-400 opacity-100' 
                      : 'text-gray-300 opacity-0 group-hover:opacity-100'
                    }
                  `} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section - Fixed at bottom */}
      <div className="p-3 border-t border-gray-100 flex-shrink-0 bg-white">
        {/* System status */}
        <div className="mb-2 p-2.5 bg-green-50/50 rounded-lg border border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-green-700 leading-tight">System Status</p>
              <p className="text-[10px] text-green-600 leading-tight">All systems operational</p>
            </div>
            <Globe className="w-3.5 h-3.5 text-green-600" />
          </div>
        </div>
        
        {/* Settings */}
        <Link
          to="/super-admin/settings"
          className={`
            flex items-center px-3 py-2 rounded-lg transition-all duration-200 group
            ${isActiveRoute('/super-admin/settings')
              ? 'bg-gray-100/60 text-gray-900 font-medium'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }
          `}
        >
          <Settings className="w-4 h-4 text-gray-400" />
          <span className="ml-3 text-sm">Settings</span>
          <ChevronRight className={`
            w-3.5 h-3.5 ml-auto transition-all duration-200
            ${isActiveRoute('/super-admin/settings')
              ? 'text-gray-400 opacity-100' 
              : 'text-gray-300 opacity-0 group-hover:opacity-100'
            }
          `} />
        </Link>
      </div>
    </aside>
  );
};

export default SuperAdminSidebar;
