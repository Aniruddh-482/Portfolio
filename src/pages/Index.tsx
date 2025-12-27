import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Aniruddh Upadhyay</title>
        <meta
          name="description"
          content="Aniruddh Upadhyay - Full-Stack Developer specializing in React, Next.js, Node.js, and MongoDB. Based in Indore, India."
        />
        <meta
          name="keywords"
          content="Aniruddh Upadhyay, Full-Stack Developer, React Developer, Next.js, Node.js, MongoDB, Software Engineer, Indore"
        />
        <meta
          property="og:title"
          content="Aniruddh Upadhyay | Full-Stack Developer"
        />
        <meta
          property="og:description"
          content="Full-Stack Developer specializing in React, Next.js, Node.js, and MongoDB."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://aniruddhupadhyay.dev" />
      </Helmet>

      <main>
        <Navbar />
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;
