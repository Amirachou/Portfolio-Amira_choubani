import { BrowserRouter } from "react-router-dom";
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  StarsCanvas,
  Tech,
  Works,
} from "./components";
import { useEffect } from "react";
import Events from "./components/sections/Events";
import { config } from "./constants/config";

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="site-shell relative z-0 isolate min-h-screen bg-primary text-white">
        <div className="site-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div className="space-video-backdrop" aria-hidden="true">
          <video
            className="space-background-video"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/space-background-poster.jpg"
          >
            <source src="/space-background.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="ambient-particles pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <StarsCanvas />
        </div>
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Tech />
          <Works />
          <Events />
          <Contact />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
