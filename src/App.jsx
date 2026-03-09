import { useState, useEffect, useCallback, useRef } from "react";
import TopRibbon from "./components/TopRibbon";
import Navigation from "./components/Navigation";
import Slide from "./components/Slide";
import { slides } from "./data/slides";
import "./index.css";

export default function App() {
  const [current, setCurrent] = useState(0);
  const stageRef = useRef(null);

  const goNext = useCallback(() => {
    setCurrent((c) => Math.min(c + 1, slides.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((c) => Math.max(c - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goNext();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [current]);

  return (
    <div className="app">
      <TopRibbon />
      <main className="slide-stage" ref={stageRef}>
        <Slide key={slides[current].id} slide={slides[current]} />
      </main>
      <Navigation
        current={current}
        total={slides.length}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}
