import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { LanguageProvider } from "@/context/LanguageContext";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Portfolio from "@/pages/Portfolio";
import Islands from "@/pages/Islands";
import Vindication from "@/pages/Vindication";
import Philanthropy from "@/pages/Philanthropy";
import Recognition from "@/pages/Recognition";
import Media from "@/pages/Media";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="islands" element={<Islands />} />
              <Route path="vindication" element={<Vindication />} />
              <Route path="philanthropy" element={<Philanthropy />} />
              <Route path="recognition" element={<Recognition />} />
              <Route path="media" element={<Media />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster position="bottom-right" richColors closeButton />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
