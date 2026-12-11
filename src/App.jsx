import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Header, Footer } from "./components/layout";
import Home from "./components/home";
import About from "./components/about";
import Works from "./components/works";
import ProjectPage from "./components/project-page";
import Blog from "./components/blog";
import BlogPost from "./components/blog-post";
import Books from "./components/books";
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

  return (
    <div className="page">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Works />} />
          {PROJECT_PAGES_ENABLED && <Route path="/work/:slug" element={<ProjectPage />} />}
          <Route path="/books" element={<Books />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
