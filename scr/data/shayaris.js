import { useState } from "react";
import { RefreshCw, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { shayaris } from "./data/shayaris";
import "./App.css";

export default function App() {
  const [index, setIndex] = useState(() =>
    Math.floor(Math.random() * shayaris.length)
  );
  const [activeWord, setActiveWord] = useState(null);
  const [showMeaning, setShowMeaning] = useState(false);
  const [showAllWords, setShowAllWords] = useState(false);

  const current = shayaris[index];
  const today = new Date()
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();

  const handleRefresh = () => {
    setActiveWord(null);
    setShowMeaning(false);
    setShowAllWords(false);

    if (shayaris.length <= 1) return;

    let randomIdx = Math.floor(Math.random() * shayaris.length);
    // Avoid picking the exact same shayari card twice in a row
    while (randomIdx === index) {
      randomIdx = Math.floor(Math.random() * shayaris.length);
    }
    setIndex(randomIdx);
  };

  return (
    <div className="sky-canvas">
      <div className="phone-shell">
        <p className="top-meta">
          {current.dateLabel} • {today}
        </p>

        <div className="framed-card">
          {/* Poet Header */}
          <div className="poet-header">
            <h2 className="poet-urdu">{current.poetUrdu}</h2>
            <p className="poet-english">{current.poetEnglish}</p>
            <div className="ornament">
              <span></span>
              <Sparkles size={12} />
              <span></span>
            </div>
          </div>

          {/* Interactive Urdu Lines (One Shayari at a Time) */}
          <div className="urdu-stanza" dir="rtl">
            {current.lines.map((line, lIdx) => (
              <div key={lIdx} className="urdu-line">
                {line.words.map((w, wIdx) => {
                  const key = `${lIdx}-${wIdx}`;
                  const isSelected = activeWord === key;
                  return (
                    <span
                      key={key}
                      className={`urdu-word ${isSelected ? "active" : ""}`}
                      onMouseEnter={() => setActiveWord(key)}
                      onMouseLeave={() => setActiveWord(null)}
                      onClick={() =>
                        setActiveWord(isSelected ? null : key)
                      }
                    >
                      {w.urdu}
                      {isSelected && (
                        <span className="word-tooltip" dir="ltr">
                          {w.meaning}
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Roman Transliteration */}
          <div className="roman-block">
            {current.lines.map((line, idx) => (
              <p key={idx}>{line.roman}</p>
            ))}
          </div>

          {/* English Translation */}
          <div className="english-block">
            {current.lines.map((line, idx) => (
              <p key={idx}>{line.english}</p>
            ))}
          </div>

          {/* Action Pills */}
          <div className="pill-group">
            <button
              className="pill-btn"
              onClick={() => setShowMeaning(!showMeaning)}
            >
              READ ENGLISH MEANING
              {showMeaning ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            {showMeaning && (
              <div className="drawer-box">{current.poeticMeaning}</div>
            )}

            <button
              className="pill-btn"
              onClick={() => setShowAllWords(!showAllWords)}
            >
              LITERAL WORD MEANINGS
              {showAllWords ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            {showAllWords && (
              <div className="drawer-box word-grid">
                {current.lines.flatMap((l) => l.words).map((w, i) => (
                  <span key={i} className="word-chip">
                    <strong dir="rtl">{w.urdu}</strong> — {w.meaning}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p className="tip-text">
            Tip: Hover or tap any underlined Urdu word above for its literal meaning
          </p>
        </div>

        {/* Refresh Button */}
        <button className="refresh-btn" onClick={handleRefresh}>
          <RefreshCw size={15} />
          Refresh Shayari
        </button>
