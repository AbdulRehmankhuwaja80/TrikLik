import React, { useEffect, useState, Suspense, lazy } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import NavBar from "./Components/NavBar";
import HeroSection from "./Components/HeroSection";
import Loader from "./Components/Loader";
import CustomCursor from "./Components/CustomCursor";

const Main = lazy(() => import("./Components/Main"));
const ServicesSection = lazy(() => import("./Components/ServicesSection"));
const WorkSection = lazy(() => import("./Components/WorkSection"));
const ReviewSection = lazy(() => import("./Components/ReviewSection"));
const ContactUs = lazy(() => import("./Components/ContactUs"));
const Footer = lazy(() => import("./Components/Footer"));

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 2000,
      easing: "ease-out-cubic",
      once: true,
      offset: 0,
    });

    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header>
        <NavBar />
        <HeroSection />
      </header>

      <main id="main-content" aria-label="Main content">
        <Suspense fallback={<div style={{ minHeight: "200px" }} aria-hidden="true" />}>
          <Main />
          <ServicesSection />
          <WorkSection />
          <ReviewSection />
          <ContactUs />
        </Suspense>
      </main>

      <Suspense fallback={<div style={{ minHeight: "80px" }} aria-hidden="true" />}>
        <Footer />
      </Suspense>

      <CustomCursor />
    </>
  );
};

export default App;
