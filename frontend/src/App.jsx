import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Departments from "./pages/Departments";
import BookAppointment from "./pages/BookAppointment";
import Gallery from "./pages/Gallery";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import PatientAuth from "./pages/PatientAuth";
import MedicalStore from "./pages/MedicalStore";
import Payment from "./pages/Payment";
import ReceptionStation from "./pages/ReceptionStation";
import VideoConsult from "./pages/VideoConsult";
import StaffAccounts from "./pages/StaffAccounts";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/pharmacy" element={<MedicalStore />} />
          <Route path="/pay" element={<Payment />} />
          <Route path="/patient/login" element={<PatientAuth />} />
          <Route path="/video/:appointmentId" element={<VideoConsult />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/reception" element={<ReceptionStation />} />
          <Route path="/admin/staff" element={<StaffAccounts />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
