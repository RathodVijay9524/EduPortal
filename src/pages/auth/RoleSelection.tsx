import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { selectUser, logout } from '../../store/slices/authSlice';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Shield, 
  UserCog,
  ArrowRight 
} from 'lucide-react';
import { getRoleDisplayName, getPortalRoute } from '../../utils/helpers';

const RoleSelection: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  if (!user || !user.roles || user.roles.length === 0) {
    navigate('/login', { replace: true });
    return null;
  }

  // If user has only one role, redirect directly
  if (user.roles.length === 1) {
    const redirectPath = getPortalRoute(user.roles);
    navigate(redirectPath, { replace: true });
    return null;
  }

  const handleRoleSelect = (role: string) => {
    const redirectPath = getPortalRoute([role]);
    navigate(redirectPath, { replace: true });
  };

  const getRoleIcon = (role: string) => {
    if (role.includes('SUPER_ADMIN')) return <Shield size={32} />;
    if (role.includes('ADMIN') || role.includes('SUPER_USER')) return <UserCog size={32} />;
    if (role.includes('TEACHER')) return <BookOpen size={32} />;
    if (role.includes('STUDENT')) return <GraduationCap size={32} />;
    if (role.includes('PARENT')) return <Users size={32} />;
    if (role.includes('MANAGER')) return <UserCog size={32} />;
    return <UserCog size={32} />;
  };

  const getRoleColor = (role: string) => {
    if (role.includes('SUPER_ADMIN')) return 'from-purple-500 to-indigo-600';
    if (role.includes('ADMIN') || role.includes('SUPER_USER')) return 'from-blue-500 to-blue-600';
    if (role.includes('TEACHER')) return 'from-green-500 to-emerald-600';
    if (role.includes('STUDENT')) return 'from-orange-500 to-red-600';
    if (role.includes('PARENT')) return 'from-pink-500 to-rose-600';
    if (role.includes('MANAGER')) return 'from-indigo-500 to-blue-600';
    return 'from-gray-500 to-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <GraduationCap size={48} className="text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">SchoolManager</h1>
          </div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Welcome, {user.name || user.fullName || user.username}!
          </h2>
          <p className="text-gray-600">
            You have multiple roles. Please select how you'd like to continue:
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.roles.map((role) => (
            <button
              key={role}
              onClick={() => handleRoleSelect(role)}
              className="group relative bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left"
            >
              {/* Gradient Background */}
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${getRoleColor(role)} rounded-t-xl`} />

              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${getRoleColor(role)} rounded-lg flex items-center justify-center mb-4 text-white`}>
                {getRoleIcon(role)}
              </div>

              {/* Role Name */}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {getRoleDisplayName(role)}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4">
                {role.includes('ADMIN') && 'Manage school operations, users, and settings'}
                {role.includes('TEACHER') && 'Manage classes, assignments, and grades'}
                {role.includes('STUDENT') && 'View assignments, grades, and attendance'}
                {role.includes('PARENT') && 'Monitor your child\'s academic progress'}
                {role.includes('MANAGER') && 'Manage school operations and staff'}
              </p>

              {/* Continue Arrow */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  Continue as {getRoleDisplayName(role)}
                </span>
                <ArrowRight className="text-blue-600 group-hover:translate-x-1 transition-transform" size={20} />
              </div>
            </button>
          ))}
        </div>

        {/* Logout Link */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              dispatch(logout());
              navigate('/login', { replace: true });
            }}
            className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
          >
            Not you? Sign out
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
