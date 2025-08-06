import { useState } from 'react';
import Header from './components/organisms/Header';
import Footer from './components/organisms/Footer';
import ScrollToTop from './components/atoms/ScrollToTop';
import HomePage from './pages/HomePage';
import DiseasesPage from './pages/DiseasesPage';
import DiseaseDetailPage from './pages/DiseaseDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedDiseaseId(null);
  };

  const handleViewDiseaseDetails = (diseaseId) => {
    setSelectedDiseaseId(diseaseId);
    setCurrentPage('disease-detail');
  };

  const handleBackToDisseases = () => {
    setCurrentPage('diseases');
    setSelectedDiseaseId(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'diseases':
        return <DiseasesPage onViewDiseaseDetails={handleViewDiseaseDetails} />;
      case 'disease-detail':
        return (
          <DiseaseDetailPage 
            diseaseId={selectedDiseaseId} 
            onBack={handleBackToDisseases} 
          />
        );
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="app__main">
        {renderCurrentPage()}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App
