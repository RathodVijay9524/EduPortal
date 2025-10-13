import React from 'react';
import TeacherSidebar from '../components/teacher/TeacherSidebar';
import TeacherNavbar from '../components/teacher/TeacherNavbar';

interface TeacherLayoutProps {
  children: React.ReactNode;
}

const TeacherLayout: React.FC<TeacherLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <TeacherSidebar />
      <div className="ml-62">
        <TeacherNavbar />
        <main className="pt-10 min-h-screen">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherLayout;
