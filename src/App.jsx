import { Routes, Route, Navigate } from 'react-router-dom';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Enquiry from './pages/Enquiry';
import Contact from './pages/Contact';
import AcademicAssistance from './pages/AcademicAssistance';
import VehicleSourcing from './pages/VehicleSourcing';
import WatchesJewellery from './pages/WatchesJewellery';
import PropertyServices from './pages/PropertyServices';
import TechnicalServices from './pages/TechnicalServices';
import FurnitureServices from './pages/FurnitureServices';
import LawyerServices from './pages/LawyerServices';
import PrivateJet from './pages/PrivateJet';
import RentalServices from './pages/RentalServices';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/about.html" element={<About />} />
      <Route path="/services.html" element={<Services />} />
      <Route path="/enquiry.html" element={<Enquiry />} />
      <Route path="/contact.html" element={<Contact />} />
      <Route path="/academic-assistance.html" element={<AcademicAssistance />} />
      <Route path="/vehicle-sourcing.html" element={<VehicleSourcing />} />
      <Route path="/watches-jewellery.html" element={<WatchesJewellery />} />
      <Route path="/property-services.html" element={<PropertyServices />} />
      <Route path="/technical-services.html" element={<TechnicalServices />} />
      <Route path="/furniture-services.html" element={<FurnitureServices />} />
      <Route path="/lawyer-services.html" element={<LawyerServices />} />
      <Route path="/private-jet.html" element={<PrivateJet />} />
      <Route path="/rental-services.html" element={<RentalServices />} />
      {/* A real 404 rather than a silent redirect, so broken links are visible. */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
