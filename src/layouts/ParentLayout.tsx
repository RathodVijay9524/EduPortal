import React from 'react';
import ParentSidebar from '../components/parent/ParentSidebar';
import ParentNavbar from '../components/parent/ParentNavbar';

interface ParentLayoutProps {
  children: React.ReactNode;
}

const ParentLayout: React.FC<ParentLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <ParentSidebar />
      <div className="ml-62">
        <ParentNavbar />
        <main className="pt-10 min-h-screen">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ParentLayout;
