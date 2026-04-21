import { Routes, Route } from "react-router-dom";
import MeOnboarding from "./pages/onboarding/MeOnboarding";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import About from "./pages/About";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import AuthLayout from "./layout/AuthLayout";
import ProfessionalPage from "./pages/booking/Professional";
import BookAppointment from "./pages/booking/BookAppointment";
import Checkout from "./pages/checkout/Checkout";
import AddNewCard from "./pages/checkout/AddNewCard";
import EnterCode from "./pages/auth/EnterCode";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import Service from "./pages/services/Service";
import Services from "./pages/services/Services";

const App = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/enter-code" element={<EnterCode />} />

      </Route>
      <Route path="/" element={<MeOnboarding />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service" element={<Service />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/book-appointments" element={<ProfessionalPage />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/add-new-card" element={<AddNewCard />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
