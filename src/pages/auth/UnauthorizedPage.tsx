import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';
import { useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import { getPortalRoute } from '../../utils/helpers';

const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoHome = () => {
    if (user) {
      const homePath = getPortalRoute(user.roles || []);
      navigate(homePath, { replace: true });
    } else {
      navigate('/login', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-red-100 rounded-full mb-6">
            <ShieldAlert className="text-red-600" size={48} />
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h1>
          
          {/* Message */}
          <p className="text-gray-600 mb-2">
            You don't have permission to access this page.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Please contact your administrator if you believe this is a mistake.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleGoBack}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-all"
            >
              <ArrowLeft size={20} />
              Go Back
            </button>
            <button
              onClick={handleGoHome}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-all"
            >
              <Home size={20} />
              Go to Dashboard
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <p className="mt-6 text-sm text-gray-500">
          Error Code: 403 - Forbidden
        </p>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
