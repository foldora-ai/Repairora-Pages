import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./index.css";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(<HelmetProvider><Index /></HelmetProvider>);
}

const header = document.getElementById("header-root");
const footer = document.getElementById("footer-root");
if (header) createRoot(header).render(<Navbar />);
if (footer) createRoot(footer).render(<Footer />);
