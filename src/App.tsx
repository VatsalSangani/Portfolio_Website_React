import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AnalyticsProvider } from './contexts/AnalyticsContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {
  useEffect(() => {
    document.title = 'Vatsal Sangani — AI/ML Engineer | LangGraph • RAG • AWS';
  }, []);

  return (
    <ThemeProvider>
      <AnalyticsProvider>
        <Router>
          <div className="min-h-screen">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Navbar />
                    <main>
                      <Hero />
                      <About />
                      <Skills />
                      <Experience />
                      <Projects />
                      <Certifications />
                      <Contact />
                    </main>
                    <Footer />
                  </>
                }
              />
            </Routes>
          </div>
        </Router>
      </AnalyticsProvider>
    </ThemeProvider>
  );
}

export default App;
