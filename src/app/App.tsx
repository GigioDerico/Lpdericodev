import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

const DericoOS = lazy(() => import("./derico-os/DericoOS"));
import AdminLayout from "./admin/layout";
import AdminDashboard from "./admin/page";
import AdminLogin from "./admin/login/page";
import SettingsPage from "./admin/settings/page";
import AdminProjects from "./admin/projects/page";
import AdminTestimonials from "./admin/testimonials/page";
import AdminIntegrations from "./admin/integrations/page";

import { Toaster } from "sonner";
import { useIntegrations, IntegrationScripts } from "./hooks/useIntegrations";

export default function App() {
  const { settings, loaded } = useIntegrations();

  return (
    <BrowserRouter>
      <Toaster richColors position="top-center" />
      {loaded && <IntegrationScripts settings={settings} />}
      <Routes>
        {/* Public Route */}
        <Route
          path="/"
          element={
            <Suspense fallback={null}>
              <DericoOS />
            </Suspense>
          }
        />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="integrations" element={<AdminIntegrations />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
      </Routes>
    </BrowserRouter>
  );
}
