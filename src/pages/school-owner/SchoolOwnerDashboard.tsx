import React, { useEffect, useState } from 'react';
import { useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  AlertCircle
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import api from '../../services/api';

interface DashboardStats {
  totalStudents?: number;
  totalTeachers?: number;
  totalClasses?: number;
  totalSubjects?: number;
  activeStudents?: number;
  activeTeachers?: number;
  totalFeeCollected?: number;
  totalFeePending?: number;
  averageAttendancePercentage?: number;
  newStudentsThisMonth?: number;
  upcomingExams?: number;
  pendingAssignments?: number;
}

const SchoolOwnerDashboard: React.FC = () => {
  const user = useAppSelector(selectUser);
  const [stats, setStats] = useState<DashboardStats>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  console.log('📊 SchoolOwnerDashboard rendering...', { user, loading });

  useEffect(() => {
    console.log('📊 SchoolOwnerDashboard mounted, loading stats...');
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('📊 Loading dashboard stats...');
      
      const response = await api.get('/api/v1/dashboard/school-owner');
      console.log('📊 Dashboard API response:', response.data);
      
      // Handle both wrapped and direct response structures
      const data = response.data.data || response.data;
      setStats(data);
      
      console.log('✅ Dashboard stats loaded:', data);
    } catch (error: any) {
      console.error('❌ Error loading dashboard stats:', error);
      setError(error.response?.data?.message || error.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome back, {user?.name || user?.fullName || user?.username}! 👋
        </h1>
        <p className="text-gray-600">
          Here's what's happening in your school today
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-red-800 mb-1">Error Loading Dashboard</h4>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-md animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Students"
            value={stats.totalStudents || 0}
            icon={<Users className="text-blue-600" size={24} />}
            trend={stats.newStudentsThisMonth ? { value: stats.newStudentsThisMonth, isPositive: true } : undefined}
            trendLabel={stats.newStudentsThisMonth ? `+${stats.newStudentsThisMonth} this month` : undefined}
            bgColor="bg-blue-50"
          />

          <StatCard
            title="Total Teachers"
            value={stats.totalTeachers || 0}
            icon={<GraduationCap className="text-green-600" size={24} />}
            bgColor="bg-green-50"
          />

          <StatCard
            title="Total Classes"
            value={stats.totalClasses || 0}
            icon={<BookOpen className="text-purple-600" size={24} />}
            bgColor="bg-purple-50"
          />

          <StatCard
            title="Fee Collection"
            value={`₹${(stats.totalFeeCollected || 0).toLocaleString()}`}
            icon={<DollarSign className="text-orange-600" size={24} />}
            subtitle={`Pending: ₹${(stats.totalFeePending || 0).toLocaleString()}`}
            bgColor="bg-orange-50"
          />
        </div>
      )}

      {/* Secondary Stats */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Attendance Rate</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.averageAttendancePercentage?.toFixed(1) || '0'}%
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Upcoming Exams</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.upcomingExams || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Assignments</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.pendingAssignments || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <BookOpen className="text-orange-600" size={24} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => window.location.href = '/school-owner/students'}
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center"
          >
            <Users className="text-blue-600 mx-auto mb-2" size={28} />
            <span className="text-sm font-medium text-gray-700">Manage Students</span>
          </button>

          <button
            onClick={() => window.location.href = '/school-owner/teachers'}
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-center"
          >
            <GraduationCap className="text-green-600 mx-auto mb-2" size={28} />
            <span className="text-sm font-medium text-gray-700">Manage Teachers</span>
          </button>

          <button
            onClick={() => window.location.href = '/school-owner/attendance'}
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-center"
          >
            <Calendar className="text-purple-600 mx-auto mb-2" size={28} />
            <span className="text-sm font-medium text-gray-700">Mark Attendance</span>
          </button>

          <button
            onClick={() => window.location.href = '/school-owner/reports'}
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all text-center"
          >
            <TrendingUp className="text-orange-600 mx-auto mb-2" size={28} />
            <span className="text-sm font-medium text-gray-700">View Reports</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchoolOwnerDashboard;
