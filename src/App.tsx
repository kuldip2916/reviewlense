import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEO from './components/SEO';
import Home from './pages/Home';
import Features from './pages/Features';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Welcome from './pages/Welcome';
import Goodbye from './pages/Goodbye';
import Stats from './pages/Stats';
import Ratings from './pages/Ratings';
import Analyze from './pages/Analyze';
import ArticlePage from './pages/ArticlePage';
import { GUIDES } from './content/guides';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <main style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '140px 24px 80px', textAlign: 'center' }}>
      <SEO title="Page not found | ReviewLens" description="This page doesn't exist." noindex />
      <div>
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 12 }}>Page not found</h1>
        <p style={{ color: '#94a3b8', marginBottom: 24 }}>The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn-primary">Go to the homepage</Link>
      </div>
    </main>
  );
}

/** The router lives outside App: BrowserRouter in the browser (main.tsx),
 *  StaticRouter at build time (entry-server.tsx). */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <div className="mesh-bg" />
      <div className="grid-overlay" />
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/faq"      element={<FAQ />} />
        <Route path="/privacy"  element={<Privacy />} />
        <Route path="/blog"     element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/welcome"  element={<Welcome />} />
        <Route path="/goodbye"  element={<Goodbye />} />
        <Route path="/stats"    element={<><SEO title="Stats | ReviewLens" description="Private usage dashboard." noindex /><Stats /></>} />
        <Route path="/ratings"  element={<><SEO title="Ratings | ReviewLens" description="Private page." noindex /><Ratings /></>} />
        <Route
          path="/analyze"
          element={
            <>
              <SEO
                title="Free Review Checker: Walmart, eBay and Etsy Links"
                description="Paste a Walmart, eBay or Etsy product link and get an A to F grade for its reviews in seconds. Free, no account, nothing to install."
                canonical="/analyze/"
              />
              <Analyze />
            </>
          }
        />
        {GUIDES.map((g) => (
          <Route key={g.path} path={g.path} element={<ArticlePage article={g} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
