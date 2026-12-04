import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { HomePage } from "@/pages/HomePage";
import { ScamsLibraryPage } from "@/pages/ScamsLibraryPage";
import { ScamDetailPage } from "@/pages/ScamDetailPage";
import { UpiSafetyPage } from "@/pages/UpiSafetyPage";
import { PersonalSafetyPage } from "@/pages/PersonalSafetyPage";
import { IdentifyFakePage } from "@/pages/IdentifyFakePage";
import { QuizPage } from "@/pages/QuizPage";
import { EmergencyPage } from "@/pages/EmergencyPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { ProjectInfoPage } from "@/pages/ProjectInfoPage";
import { DetectionCenterPage } from "@/pages/DetectionCenterPage";
import { CyberTrainingPage } from "@/pages/CyberTrainingPage";

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF8F4] p-6 text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#1B4332]">
            క్షమించండి, పేజీ లోడ్ చేయడంలో సమస్య వచ్చింది / Something went wrong
          </h1>
          <Button onClick={() => window.location.reload()}>
            పేజీ రీలోడ్ చేయండి / Reload Page
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}

const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
      <h1 className="text-3xl font-extrabold text-[#1B4332]">404</h1>
      <p className="text-slate-600">
        {t("మీరు వెతుకుతున్న పేజీ కనబడలేదు.", "The page you requested was not found.")}
      </p>
      <Link to="/">
        <Button>{t("హోమ్ పేజీకి వెళ్ళండి", "Go to Home")}</Button>
      </Link>
    </div>
  );
};

export function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ProgressProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/scams" element={<ScamsLibraryPage />} />
                <Route path="/scams/:slug" element={<ScamDetailPage />} />
                <Route path="/upi-safety" element={<UpiSafetyPage />} />
                <Route path="/personal-safety" element={<PersonalSafetyPage />} />
                <Route path="/identify-fake" element={<IdentifyFakePage />} />
                <Route path="/detection" element={<DetectionCenterPage />} />
                <Route path="/detection/:tool" element={<DetectionCenterPage />} />
                <Route path="/cyber-training" element={<CyberTrainingPage />} />
                <Route path="/quiz" element={<QuizPage />} />
                <Route path="/emergency" element={<EmergencyPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/project-info" element={<ProjectInfoPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </ProgressProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
