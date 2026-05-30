import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import AuthLayout from "./layout/AuthLayout";
import { ProtectedRoute } from "./components/common/ProtectedRoute";

const MeOnboarding = lazy(() => import("./pages/onboarding/MeOnboarding"));
const Notifications = lazy(() => import("./pages/Notifications"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Register = lazy(() => import("./pages/auth/Register"));
const Login = lazy(() => import("./pages/auth/Login"));
const ProfessionalPage = lazy(() => import("./pages/booking/Professional"));
const BookAppointment = lazy(() => import("./pages/booking/BookAppointment"));
const Checkout = lazy(() => import("./pages/checkout/Checkout"));
const AddNewCard = lazy(() => import("./pages/checkout/AddNewCard"));
const EnterCode = lazy(() => import("./pages/auth/EnterCode"));
const Service = lazy(() => import("./pages/services/Service"));
const Services = lazy(() => import("./pages/services/Services"));

const App = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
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
    </Suspense>
  );
};
export default App