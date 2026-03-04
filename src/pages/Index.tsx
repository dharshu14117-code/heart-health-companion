import { useState } from 'react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import LandingPage from '@/components/LandingPage';
import AssessmentWizard from '@/components/AssessmentWizard';
import ChatBot from '@/components/ChatBot';

const Index = () => {
  const [page, setPage] = useState<'home' | 'assess'>('home');

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Navbar onNavigate={setPage} currentPage={page} />
        {page === 'home' && <LandingPage onStartAssessment={() => setPage('assess')} />}
        {page === 'assess' && <AssessmentWizard onGoHome={() => setPage('home')} />}
        <ChatBot />
      </div>
    </LanguageProvider>
  );
};

export default Index;
