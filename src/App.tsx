import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DivisionPage from "./pages/DivisionPage";
import AdminPage from "./pages/AdminPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import SopPage from "./pages/SopPage";
import StudioHirePage from "./pages/StudioHirePage";
import BookPage from "./pages/BookPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { AudioProvider } from "./context/AudioContext";
import AudioPlayer from "./components/AudioPlayer";
import PageTransition from "./components/PageTransition";
import ScrollToTop from "./components/ScrollToTop";
import RouteHead from "./components/RouteHead";
import { HelmetProvider } from "react-helmet-async";

const queryClient = new QueryClient();

export const AppContent = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RouteHead />
        <AuthProvider>
          <AudioProvider>
            <ScrollToTop />
            <PageTransition>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/divisions/:slug" element={<DivisionPage />} />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/studio-hire" element={<StudioHirePage />} />
                <Route path="/book" element={<BookPage />} />
                <Route path="/sop/episodes" element={<SopPage />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
            <AudioPlayer />
          </AudioProvider>
        </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => <HelmetProvider><BrowserRouter><AppContent /></BrowserRouter></HelmetProvider>;

export default App;

