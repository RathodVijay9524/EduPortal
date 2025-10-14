import React from 'react';
import { X, Mail, Phone, User, Calendar, Shield, CheckCircle, XCircle } from 'lucide-react';
import type { School } from '../../store/slices/schoolSlice';

interface SchoolDetailsModalProps {
  show: boolean;
  onClose: () => void;
  school: School;
}

const SchoolDetailsModal: React.FC<SchoolDetailsModalProps> = ({ show, onClose, school }) => {
  if (!show) return null;

  // Check for both isDeleted and deleted properties for compatibility
  const isDeleted = school.isDeleted || (school as any).deleted || false;
  const isActive = school.accountStatus?.isActive ?? school.isActive ?? school.active ?? false;

  const getRoleBadges = () => {
    if (!school.roles || school.roles.length === 0) {
      return <span className="text-sm text-gray-500">No roles assigned</span>;
    }

    return school.roles.map((role, index) => {
      let roleName = '';
      if (typeof role === 'string') {
        // Extract role name from string format
        const nameMatch = role.match(/name=([^,)]+)/);
        roleName = nameMatch ? nameMatch[1] : role;
      } else if (role && typeof role === 'object') {
        roleName = role.name || '';
      }

      const displayName = roleName.replace('ROLE_', '');
      const colorClass = roleName.includes('SUPER_USER') 
        ? 'bg-purple-100 text-purple-800' 
        : 'bg-blue-100 text-blue-800';

      return (
        <span
          key={index}
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass} mr-2`}
        >
          {displayName}
        </span>
      );
    });
  };

  const getStatusBadge = () => {
    if (isDeleted) {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
          <XCircle className="w-4 h-4 mr-1.5" />
          Deleted
        </span>
      );
    }
    
    if (isActive) {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
          <CheckCircle className="w-4 h-4 mr-1.5" />
          Active
        </span>
      );
    }

    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
        <XCircle className="w-4 h-4 mr-1.5" />
        Inactive
      </span>
    );
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{school.name}</h2>
                <p className="text-blue-100 text-sm">School Owner Details</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Status Section */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
              Account Status
            </h3>
            <div className="flex items-center space-x-3">
              {getStatusBadge()}
            </div>
          </div>

          {/* Basic Information */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide flex items-center">
              <User className="w-4 h-4 mr-2" />
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Full Name</p>
                <p className="text-sm font-medium text-gray-900">{school.name}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Username</p>
                <p className="text-sm font-medium text-gray-900">@{school.username}</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1 flex items-center">
                  <Mail className="w-3 h-3 mr-1" />
                  Email Address
                </p>
                <p className="text-sm font-medium text-gray-900 break-all">{school.email}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1 flex items-center">
                  <Phone className="w-3 h-3 mr-1" />
                  Phone Number
                </p>
                <p className="text-sm font-medium text-gray-900">
                  {school.phoNo || school.phone || 'Not provided'}
                </p>
              </div>
            </div>
          </div>

          {/* Roles */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Assigned Roles
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              {getRoleBadges()}
            </div>
          </div>

          {/* About */}
          {school.about && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                About
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">{school.about}</p>
              </div>
            </div>
          )}

          {/* Timestamps */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Timestamps
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {school.createdOn && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1">Created On</p>
                  <p className="text-sm font-medium text-gray-900">{formatDate(school.createdOn)}</p>
                </div>
              )}
              {school.updatedOn && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1">Last Updated</p>
                  <p className="text-sm font-medium text-gray-900">{formatDate(school.updatedOn)}</p>
                </div>
              )}
              {school.deletedOn && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1">Deleted On</p>
                  <p className="text-sm font-medium text-red-600">{formatDate(school.deletedOn)}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 rounded-b-lg flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchoolDetailsModal;

