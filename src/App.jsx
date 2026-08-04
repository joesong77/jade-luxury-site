import React from "react";
import { Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import LoadingState from "./components/LoadingState.jsx";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const CollectionsPage = lazy(() => import("./pages/CollectionsPage.jsx"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage.jsx"));
const KnowledgePage = lazy(() => import("./pages/KnowledgePage.jsx"));
const ArticlePage = lazy(() => import("./pages/ArticlePage.jsx"));
const BrandStoryPage = lazy(() => import("./pages/BrandStoryPage.jsx"));
const AppointmentPage = lazy(() => import("./pages/AppointmentPage.jsx"));
const CheckoutResultPage = lazy(() => import("./pages/CheckoutResultPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  return (
    <>
      <Header />
      <Suspense fallback={<LoadingState label="正在拋光頁面" />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageShell><HomePage /></PageShell>} />
            <Route path="/home" element={<PageShell><HomePage /></PageShell>} />
            <Route path="/collections" element={<PageShell><CollectionsPage /></PageShell>} />
            <Route path="/collections/:category" element={<PageShell><CollectionsPage /></PageShell>} />
            <Route path="/products/:slug" element={<PageShell><ProductDetailPage /></PageShell>} />
            <Route path="/knowledge" element={<PageShell><KnowledgePage /></PageShell>} />
            <Route path="/knowledge/:slug" element={<PageShell><ArticlePage /></PageShell>} />
            <Route path="/brand" element={<PageShell><BrandStoryPage /></PageShell>} />
            <Route path="/appointment" element={<PageShell><AppointmentPage /></PageShell>} />
            <Route path="/checkout/:status" element={<PageShell><CheckoutResultPage /></PageShell>} />
            <Route path="*" element={<PageShell><NotFoundPage /></PageShell>} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      <Footer />
    </>
  );
}
