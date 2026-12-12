import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

import Nav from "@components/Nav";
import Footer from "@components/Footer";
import SEO from "@components/SEO";

import "@assets/styles/global.css";

function Layout({ children }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    setTheme(document.body.classList.contains("dark") ? "dark" : "light");
  }, []);

  const onUpdateTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.body.classList.remove("light", "dark");
    document.body.classList.add(nextTheme);
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch (error) {
      // The toggle still works when browser storage is disabled.
    }
  };

  return (
    <>
      <SEO />
      <Nav onUpdateTheme={onUpdateTheme} theme={theme} />
      <main>{children}</main>
      <Footer />
    </>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
