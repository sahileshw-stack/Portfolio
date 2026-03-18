import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import About from "./About";
import Resume from "./Resume";
import "./App.css";
import Project from "./Project";

export default function App() {

  // 🔹 typewriter logic
  const words = ["MERN Developer...", "UI/UX Designer..."];
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
  const t = setTimeout(() => {

    // typing
    if (!del && j <= words[i].length) {
      setText(words[i].slice(0, j));
      setJ(j + 1);
    }

    // pause at full word
    else if (!del && j > words[i].length) {
      setTimeout(() => setDel(true), 800);
    }

    // deleting
    else if (del && j > 0) {
      setText(words[i].slice(0, j));
      setJ(j - 1);
    }

    // switch word (NO full-word flash)
    else if (del && j === 0) {
      setDel(false);
      setI((i + 1) % words.length);
    }

  }, del ? 40 : 150);

  return () => clearTimeout(t);
  }, [j, del, i]);


  return (
    <Router>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <div className="Ahilesh1">
              <div className="Ahilesh-left">
                <div className="hii">
                  <h2>Hi There!</h2>
                  <picture className="hand">
                    <source
                      srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f44b_1f3fe/512.webp"
                      type="image/webp"
                    />
                    <img
                      src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f44b_1f3fe/512.gif"
                      alt="👋"
                      width="32"
                      height="32"
                    />
                  </picture>
                </div>

                <h3 className="Ahilesh">
                  I'M <span className="A">AHILESHWARAN</span>
                </h3>

                <h3 className="sub">
                  <span className="typing">{text}</span>
                </h3>
              </div>

              <div className="Ahilesh-right">
                <img
                  className="hero-img"
                  src="download.png"
                  alt="developer"
                />
              </div>
            </div>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/blogs" element={<h2>Blogs Page</h2>} />
      </Routes>
    </Router>
  );
}
