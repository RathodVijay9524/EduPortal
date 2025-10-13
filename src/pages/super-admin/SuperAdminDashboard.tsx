import React from 'react';
import { useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import { School, Users, DollarSign, TrendingUp } from 'lucide-react';
import StatCard from '../../components/common/StatCard';

const SuperAdminDashboard: React.FC = () => {
  const user = useAppSelector(selectUser);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Super Admin Dashboard
        </h1>
        <p className="text-gray-600">
          Platform-wide analytics and management
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Schools"
          value={25}
          icon={<School className="text-blue-600" size={24} />}
          trend={{ value: 15, isPositive: true }}
          bgColor="bg-blue-50"
        />

        <StatCard
          title="Total Users"
          value={1250}
          icon={<Users className="text-green-600" size={24} />}
          trend={{ value: 8, isPositive: true }}
          bgColor="bg-green-50"
        />

        <StatCard
          title="Monthly Revenue"
          value="$45,000"
          icon={<DollarSign className="text-purple-600" size={24} />}
          trend={{ value: 12, isPositive: true }}
          bgColor="bg-purple-50"
        />

        <StatCard
          title="Platform Growth"
          value="22%"
          icon={<TrendingUp className="text-orange-600" size={24} />}
          bgColor="bg-orange-50"
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Platform Analytics</h2>
        <p className="text-gray-600">Detailed analytics will appear here.</p>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
