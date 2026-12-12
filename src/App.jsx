import { useCallback, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer } from "./components/layout";
import Home from "./components/home";
import About from "./components/about";
import Works from "./components/works";
import ProjectPage from "./components/project-page";
import Blog from "./components/blog";
import BlogPost from "./components/blog-post";
import Books from "./components/books";
import NotFound from "./components/not-found";
import Colophon from "./components/colophon";
import Chess from "./components/chess";
import { useKonami } from "./components/fx";
import { PROJECT_PAGES_ENABLED } from "./data/site";
import useTheme from "./hooks/use-theme";
import resumePDF from "./assets/Asadullah_Hamidi_Resume.pdf";

function Resume() {
  useEffect(() => {
    window.location.href = resumePDF;
  }, []);
  return null;
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const { pathname } = useLocation();

  useEffect(() => {
    fetch("https://blog-api-h1by.vercel.app/visit", { method: "GET" }).catch(() => {});
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Easter egg: the Konami code flips the site into a terminal look.
  const [terminal, setTerminal] = useState(false);
  const [toast, setToast] = useState(null);
  const toggleTerminal = useCallback(() => setTerminal((on) => !on), []);
  useKonami(toggleTerminal);
  useEffect(() => {
    const root = document.documentElement;
    if (terminal) root.dataset.mode = "terminal";
    else delete root.dataset.mode;
  }, [terminal]);
  useEffect(() => {
    if (!terminal && toast === null) return;
    setToast(terminal ? "terminal mode: on · enter the code again to exit" : "terminal mode: off");
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [terminal]);

  return (
    <div className="page">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="main">
        <Routes key={pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Works />} />
          {PROJECT_PAGES_ENABLED && <Route path="/work/:slug" element={<ProjectPage />} />}
          <Route path="/books" element={<Books />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/colophon" element={<Colophon />} />
          <Route path="/chess" element={<Chess />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {toast && (
        <p className="toast" role="status" key={toast}>
          {toast}
        </p>
      )}
    </div>
  );
}
