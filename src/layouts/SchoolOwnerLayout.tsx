import React from 'react';
import SchoolOwnerSidebar from '../components/school-owner/SchoolOwnerSidebar';
import SchoolOwnerNavbar from '../components/school-owner/SchoolOwnerNavbar';

interface SchoolOwnerLayoutProps {
  children: React.ReactNode;
}

const SchoolOwnerLayout: React.FC<SchoolOwnerLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <SchoolOwnerSidebar />
      <div className="ml-62">
        <SchoolOwnerNavbar />
        <main className="pt-10 min-h-screen">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default SchoolOwnerLayout;
