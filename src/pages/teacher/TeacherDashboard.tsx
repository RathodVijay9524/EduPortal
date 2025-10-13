import React from 'react';
import { useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import { Users, BookOpen, ClipboardList, Calendar } from 'lucide-react';
import StatCard from '../../components/common/StatCard';

const TeacherDashboard: React.FC = () => {
  const user = useAppSelector(selectUser);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome, {user?.name || user?.fullName || user?.username}! 👋
        </h1>
        <p className="text-gray-600">
          Here's your teaching overview for today
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="My Classes"
          value={3}
          icon={<BookOpen className="text-blue-600" size={24} />}
          bgColor="bg-blue-50"
        />

        <StatCard
          title="Total Students"
          value={75}
          icon={<Users className="text-green-600" size={24} />}
          bgColor="bg-green-50"
        />

        <StatCard
          title="Pending Assignments"
          value={12}
          icon={<ClipboardList className="text-orange-600" size={24} />}
          bgColor="bg-orange-50"
        />

        <StatCard
          title="Attendance Today"
          value="85%"
          icon={<Calendar className="text-purple-600" size={24} />}
          bgColor="bg-purple-50"
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Today's Schedule</h2>
        <p className="text-gray-600">Your class schedule will appear here.</p>
      </div>
    </div>
  );
};

export default TeacherDashboard;
