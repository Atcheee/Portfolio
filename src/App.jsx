import React, { useEffect } from "react";
import Header from "./components/Header";
import Work from "./components/Work";
import About from "./components/About";
import Skills from "./components/Skills";
import SideProjects from "./components/SideProjects";
import Contact from "./components/Contact";
import Nav from "./components/Nav";
import { handleSectionLink } from "./scrollToSection";

export const App = () => {
  useEffect(() => {
    document.addEventListener("click", handleSectionLink);
    return () => document.removeEventListener("click", handleSectionLink);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Work />
        <About />
        <Skills />
        <SideProjects />
        <Contact />
      </main>
      <Nav />
    </>
  );
};

export default App;
