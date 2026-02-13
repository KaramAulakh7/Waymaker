import {
  BrowserRouter as Container,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { StoreModel } from "@/state/store";
import { LoginGuard, MainGuard } from "./ProtectedRoute";
import NotFound from "../pages/NotFound";
import { Login } from "../pages/auth/login";
import { ForgotPassword } from "../pages/auth/ForgotPassword";
import Dashboard from "../pages/Dashboard";
import AdminLayout from "../components/AdminLayout";
import Services from "../pages/Services";
import Portfolio from "../pages/Portfolio";
import PersonalLifeGuidance from "../pages/Services/PersonalLifeGuidance";
import Bookings from "../pages/Bookings/Bookings";
import { VerifyOTP } from "../pages/auth/VerifyIdentity";
import Profile from "../pages/auth/Profile";
import ChangePassword from "../pages/auth/ChangePassword";

export const AppRoutes = () => {
  const isValid = useSelector((store: StoreModel) => store.auth.token);

  return (
    <Container>
      <Routes>
        <Route
          path="/"
          element={
            isValid ? (
              <Navigate to={`/dashboard`} replace />
            ) : (
              <Navigate to={`/login`} replace />
            )
          }
        />
        <Route path="/" element={<LoginGuard />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-identity" element={<VerifyOTP />} />
          {/* <Route path="/set-new-password" element={<SetNewPassword />} /> */}
        </Route>
        <Route element={<MainGuard />}>
          <Route
            path="/dashboard"
            element={
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            }
          />
          <Route
            path="/services"
            element={
              <AdminLayout>
                <Services />
              </AdminLayout>
            }
          />
          <Route
            path="/portfolio"
            element={
              <AdminLayout>
                <Portfolio />
              </AdminLayout>
            }
          />
          <Route
            path="/personal-life-guidance"
            element={
              <AdminLayout>
                <PersonalLifeGuidance />
              </AdminLayout>
            }
          />
          <Route
            path="/bookings"
            element={
              <AdminLayout>
                <Bookings />
              </AdminLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <AdminLayout>
                <Profile />
              </AdminLayout>
            }
          />
             <Route
            path="/change-password"
            element={
              <AdminLayout>
                <ChangePassword />
              </AdminLayout>
            }
          />
          {/* <Route
            path="/users"
            element={
              <AdminLayout>
                <Users />
              </AdminLayout>
            }
          /> */}
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Container>
  );
};

export default AppRoutes;
