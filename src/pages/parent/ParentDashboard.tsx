import React from 'react';
import { useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import { Users, BookOpen, Calendar, DollarSign } from 'lucide-react';
import StatCard from '../../components/common/StatCard';

const ParentDashboard: React.FC = () => {
  const user = useAppSelector(selectUser);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome, {user?.name || user?.fullName || user?.username}! 👋
        </h1>
        <p className="text-gray-600">
          Monitor your child's academic progress
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Children Enrolled"
          value={1}
          icon={<Users className="text-blue-600" size={24} />}
          bgColor="bg-blue-50"
        />

        <StatCard
          title="Pending Assignments"
          value={3}
          icon={<BookOpen className="text-orange-600" size={24} />}
          bgColor="bg-orange-50"
        />

        <StatCard
          title="Attendance Rate"
          value="95%"
          icon={<Calendar className="text-green-600" size={24} />}
          bgColor="bg-green-50"
        />

        <StatCard
          title="Pending Fees"
          value="₹5,000"
          icon={<DollarSign className="text-red-600" size={24} />}
          bgColor="bg-red-50"
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Updates</h2>
        <p className="text-gray-600">Updates about your child will appear here.</p>
      </div>
    </div>
  );
};

export default ParentDashboard;
