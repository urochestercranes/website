import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Page from "./pages/Page"
import Admin from "./pages/Admin/Admin"
import Navbar from "./components/Navbar/Nav"
import Footer from "./components/Footer/Footer"
import Loading from "./components/Loading/Loading"
import LoginPage from "./pages/Admin/LoginPage"
import NotFound from "./pages/NotFound"
import './App.css'

function RequireAdmin({ children }) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    fetch('/api/me', { credentials: 'include' })
      .then(r => setStatus(r.ok ? 'authed' : 'denied'))
      .catch(() => setStatus('denied'));
  }, []);

  if (status === 'loading') return <p>Loading…</p>;
  if (status === 'denied') return <Navigate to="/login" replace />;
  return children;
}

function App() {
  const [pages, setPages] = useState([]);
  const [footer, setFooter] = useState({})
  const [loading, setLoading] = useState(2);
  const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchPages() {
            try {
                const res = await fetch('/.netlify/functions/pages');
                if (!res.ok) {
                    throw new Error(`Request failed: ${res.status}`);
                }
                const data = await res.json();
                setPages(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(prev => prev - 1);
            }
        }

        fetchPages();
    }, []);

    useEffect(() => {
      async function fetchFooter() {
        try {
              const res = await fetch('/.netlify/functions/footer');
              if (!res.ok) {
                  throw new Error(`Request failed: ${res.status}`);
              }
              const data = await res.json();
              setFooter(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(prev => prev - 1);
            }
      }

      fetchFooter();
    }, [])

    if (loading > 0) return <Loading/>;
    if (error) return <p>Error: {error}</p>;

  return (
    <>
      <BrowserRouter>
            <Navbar role="navigation" pages={pages}/>
            <Routes>
              {pages.map((page) => {
                  return <Route path={page.path} element={<Page page={page}/>}></Route>
                }
              )}
              <Route path="/login" element={<LoginPage></LoginPage>}/>
              <Route path="/admin" element={<RequireAdmin><Admin/></RequireAdmin>}/>
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer content={footer.footer}/>
      </BrowserRouter>
    </>
  )
}

export default App