import React from 'react';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardHero from '../components/dashboard/DashboardHero';
import RightSidebarWidget from '../components/dashboard/RightSidebarWidget';
import Checklist from '../components/dashboard/Checklist';
import TopResources from '../components/dashboard/TopResources';
import AcademyRow from '../components/dashboard/AcademyRow';
import CommunitySpotlight from '../components/dashboard/CommunitySpotlight';
import HelpGrid from '../components/dashboard/HelpGrid';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const Dashboard: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f7fa', fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />
      
      {/* Main Content Area */}
      <main style={{ 
        marginLeft: '72px', 
        marginTop: '64px', // offset for top navbar 
        padding: '40px 48px',
        display: 'flex',
        justifyContent: 'center'
      }}>
        {/* Maximum width container mimicking 15 inch macbook dashboard bounds */}
        <div style={{ width: '100%', maxWidth: '1120px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 280px', gap: '32px' }}>
          
          {/* Left Main Column */}
          <div style={{ minWidth: 0, paddingBottom: '64px' }}>
            <DashboardHero />
            <Checklist />
            <TopResources />
            <AcademyRow />
            <CommunitySpotlight />
            <HelpGrid />
          </div>

          {/* Right Sidebar Column */}
          <aside style={{ display: 'flex', flexDirection: 'column' }}>
            <RightSidebarWidget />
          </aside>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
