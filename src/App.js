import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './Header';
import FeaturedSection from './FeaturedSection';
import Footer from './Footer';
import AdmissionsPage from './AdmissionsPage';
import AboutCpsPage from './AboutCpsPage';
import DownloadsPage from './DownloadsPage';
import EventsPage from './EventsPage';
import MentorshipPage from './MentorshipPage';
import AlumniPage from './AlumniPage';
import OurStaffPage from './OurStaffPage';
import StudentsLeadershipPage from './StudentsLeadershipPage';
import DeanAcademicsPage from './DeanAcademicsPage';
import CpsPrimaryPage from './CpsPrimaryPage';
import CpsLaboratoryPage from './CpsLaboratoryPage';
import CpsCareersPage from './CpsCareersPage';
import CpsJsPage from './CpsJsPage';
import DepartmentsPage from './DepartmentsPage';  
import CpsIctCenterPage from './CpsIctCenterPage';
import PrivacyPolicy from './PrivacyPolicy';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import RequireAuth from './admin/RequireAuth';


const HomePage = () => (
  <>
    <FeaturedSection />
  </>
);


function App() {
  return (
    <Router>
      <Header />
      <main className="pt-[180px]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/aboutcps" element={<AboutCpsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/mentorship" element={<MentorshipPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/studentsLeadership" element={<StudentsLeadershipPage />} />
          <Route path="/deanAcademics" element={<DeanAcademicsPage />} />
          <Route path="/cpsPrimary" element={<CpsPrimaryPage />} />
          <Route path="/cpsJs" element={<CpsJsPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/cpsLaboratory" element={<CpsLaboratoryPage />} />
          <Route path="/cpsIctCenter" element={<CpsIctCenterPage />} />
          <Route path="/ourStaff" element={<OurStaffPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/cpsCareers" element={<CpsCareersPage />} />
          <Route path="/privacyPolicy" element={<PrivacyPolicy />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<RequireAuth><AdminDashboard /></RequireAuth>} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
