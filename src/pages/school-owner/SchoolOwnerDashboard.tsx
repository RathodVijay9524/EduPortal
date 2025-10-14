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
  AlertCircle,
  ClipboardList,
  CheckCircle
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import api from '../../services/api';

interface DashboardStats {
  // Basic Statistics
  totalStudents?: number;
  totalTeachers?: number;
  totalClasses?: number;
  totalSubjects?: number;
  activeStudents?: number;
  activeTeachers?: number;
  
  // Financial Analytics
  totalFeeCollected?: number;
  totalFeePending?: number;
  totalFeeCollectedThisMonth?: number;
  totalFeeOverdue?: number;
  studentsWithPendingFees?: number;
  studentsWithOverdueFees?: number;
  
  // Academic Analytics
  averageAttendancePercentage?: number;
  averageGPA?: number;
  newStudentsThisMonth?: number;
  newTeachersThisMonth?: number;
  upcomingExams?: number;
  pendingAssignments?: number;
  totalExamsScheduled?: number;
  totalAssignments?: number;
  
  // Today's Attendance
  totalAttendanceMarkedToday?: number;
  studentsPreseToday?: number;
  studentsAbsentToday?: number;
  
  // Library Analytics
  totalBooks?: number;
  booksIssued?: number;
  booksAvailable?: number;
  overdueBooks?: number;
  
  // Communication Analytics
  emailsSentThisMonth?: number;
  smsSentThisMonth?: number;
  whatsappSentThisMonth?: number;
  
  // Recent Activities
  recentActivities?: Array<{
    type: string;
    description: string;
    timestamp: string;
    performedBy: string;
  }>;
  
  // Class-wise Analytics
  classWiseAnalytics?: Array<{
    className: string;
    totalStudents: number;
    averageAttendance: number;
    averageGPA: number;
    totalFees: number;
    collectedFees: number;
  }>;
  
  // Monthly Trends
  monthlyTrends?: Array<{
    month: string;
    newAdmissions: number;
    feeCollected: number;
    averageAttendance: number;
  }>;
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
      
      // The API returns DashboardAnalytics directly
      setStats(response.data);
      
      console.log('✅ Dashboard stats loaded:', response.data);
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
            subtitle={`Active: ${stats.activeStudents || 0}`}
            bgColor="bg-blue-50"
          />

          <StatCard
            title="Total Teachers"
            value={stats.totalTeachers || 0}
            icon={<GraduationCap className="text-green-600" size={24} />}
            trend={stats.newTeachersThisMonth ? { value: stats.newTeachersThisMonth, isPositive: true } : undefined}
            trendLabel={stats.newTeachersThisMonth ? `+${stats.newTeachersThisMonth} this month` : undefined}
            subtitle={`Active: ${stats.activeTeachers || 0}`}
            bgColor="bg-green-50"
          />

          <StatCard
            title="Total Classes"
            value={stats.totalClasses || 0}
            icon={<BookOpen className="text-purple-600" size={24} />}
            subtitle={`Subjects: ${stats.totalSubjects || 0}`}
            bgColor="bg-purple-50"
          />

          <StatCard
            title="Fee Collection"
            value={`₹${(stats.totalFeeCollected || 0).toLocaleString()}`}
            icon={<DollarSign className="text-orange-600" size={24} />}
            subtitle={`Pending: ₹${(stats.totalFeePending || 0).toLocaleString()}`}
            trend={stats.totalFeeCollectedThisMonth ? { value: stats.totalFeeCollectedThisMonth, isPositive: true } : undefined}
            trendLabel={stats.totalFeeCollectedThisMonth ? `+₹${stats.totalFeeCollectedThisMonth.toLocaleString()} this month` : undefined}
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
                <p className="text-xs text-gray-500 mt-1">
                  Present Today: {stats.studentsPreseToday || 0} | Absent: {stats.studentsAbsentToday || 0}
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
                <p className="text-xs text-gray-500 mt-1">
                  Total Scheduled: {stats.totalExamsScheduled || 0}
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
                <p className="text-xs text-gray-500 mt-1">
                  Total: {stats.totalAssignments || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <ClipboardList className="text-orange-600" size={24} />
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

      {/* Library Analytics */}
      {!loading && (stats.totalBooks || stats.booksIssued || stats.booksAvailable) && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Library Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Books</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.totalBooks || 0}</p>
                </div>
                <BookOpen className="text-blue-600" size={24} />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Books Issued</p>
                  <p className="text-2xl font-bold text-green-600">{stats.booksIssued || 0}</p>
                </div>
                <TrendingUp className="text-green-600" size={24} />
              </div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Available</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.booksAvailable || 0}</p>
                </div>
                <CheckCircle className="text-purple-600" size={24} />
              </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Overdue</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.overdueBooks || 0}</p>
                </div>
                <AlertCircle className="text-orange-600" size={24} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activities */}
      {!loading && stats.recentActivities && stats.recentActivities.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activities</h2>
          <div className="space-y-3">
            {stats.recentActivities.slice(0, 5).map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{activity.description}</p>
                  <p className="text-xs text-gray-500">
                    {activity.type} • {activity.timestamp} • by {activity.performedBy}
                  </p>
                </div>
              </div>
            ))}
          </div>
      </div>
      )}
    </div>
  );
};

export default SchoolOwnerDashboard;
