import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Login from './pages/Login';
import PublicLayout from './layouts/PublicLayout';
import ThemeToggle from './components/ThemeToggle';

import { useAnalytics } from './hooks/useAnalytics';

function AnalyticsWrapper({ children }) {
  useAnalytics();
  return <>{children}</>;
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container font-body-md antialiased overflow-x-hidden transition-colors duration-300">
        <ThemeToggle />
        <AnalyticsWrapper>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Admin />} />
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/contact" element={<Contact />} />
            </Route>
          </Routes>
        </AnalyticsWrapper>
      </div>
    </Router>
  );
}

export default App;
