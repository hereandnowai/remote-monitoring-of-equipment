
import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import DashboardGrid from './components/dashboard/DashboardGrid';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <DashboardGrid />
      </main>
      <Footer />
    </div>
  );
};

export default App;
