"use client";

import { useState, useCallback } from "react";

const EXAMPLES = [
  { yoruba: "E kaaro", english: "Good morning" },
  { yoruba: "E kaasan", english: "Good afternoon" },
  { yoruba: "E kaale", english: "Good evening" },
  { yoruba: "E se", english: "Thank you" },
  { yoruba: "Bawo ni?", english: "How are you?" },
];

async function translateText(text: string, from: string, to: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Translation failed");
  const data = await res.json();
  return data[0].map((item: [string]) => item[0]).join("");
}

export default function Home() {
  const [direction, setDirection] = useState<"yo-en" | "en-yo">("yo-en");
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const fromLang = direction === "yo-en" ? "yo" : "en";
  const toLang = direction === "yo-en" ? "en" : "yo";
  const fromLabel = direction === "yo-en" ? "Yoruba" : "English";
  const toLabel = direction === "yo-en" ? "English" : "Yoruba";

  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) return;
    setIsLoading(true);
    setError("");
    try {
      const result = await translateText(sourceText, fromLang, toLang);
      setTranslatedText(result);
    } catch {
      setError("Translation failed. Please check your connection and try again.");
      setTranslatedText("");
    } finally {
      setIsLoading(false);
    }
  }, [sourceText, fromLang, toLang]);

  const handleSwap = () => {
    setDirection(d => d === "yo-en" ? "en-yo" : "yo-en");
    setSourceText(translatedText);
    setTranslatedText(sourceText);
    setError("");
  };

  const handleCopy = async () => {
    if (!translatedText) return;
    await navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExample = (phrase: { yoruba: string; english: string }) => {
    if (direction === "yo-en") {
      setSourceText(phrase.yoruba);
    } else {
      setSourceText(phrase.english);
    }
    setTranslatedText("");
    setError("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleTranslate();
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--background)" }}>
      {/* Header */}
      <header style={{
        borderBottom: "1px solid var(--border)",
        backgroundColor: "var(--surface)",
        padding: "0 24px",
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 0 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* Logo mark */}
            <div style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              backgroundColor: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3 5h8M7 3v2M3 5c0 5 2 8 4 10M11 5c0 5-2 8-4 10M14 20h7M17.5 18v2" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M15 11l2.5 6 2.5-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, color: "var(--foreground)", letterSpacing: "-0.3px" }}>
                Yoruba Translator
              </h1>
              <p style={{ fontSize: 13.5, color: "var(--muted)", margin: "2px 0 0", fontWeight: 400 }}>
                Translate between Yoruba and English
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{ maxWidth: 960, margin: "0 auto", padding: "32px 24px 64px" }}>

        {/* Language Direction Bar */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          marginBottom: 20,
        }}>
          <div style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: "var(--accent-light)",
            color: "var(--accent)",
            fontWeight: 600,
            fontSize: 14,
            minWidth: 110,
            textAlign: "center",
          }}>
            {fromLabel}
          </div>

          {/* Swap Button */}
          <button
            onClick={handleSwap}
            title="Swap languages"
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "2px solid var(--border)",
              backgroundColor: "var(--surface)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              flexShrink: 0,
              color: "var(--accent)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--accent)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
              (e.currentTarget as HTMLButtonElement).style.color = "white";
              (e.currentTarget as HTMLButtonElement).style.transform = "rotate(180deg)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--surface)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
              (e.currentTarget as HTMLButtonElement).style.transform = "rotate(0deg)";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 16V4m0 0L3 8m4-4l4 4"/>
              <path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
            </svg>
          </button>

          <div style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: "var(--accent-light)",
            color: "var(--accent)",
            fontWeight: 600,
            fontSize: 14,
            minWidth: 110,
            textAlign: "center",
          }}>
            {toLabel}
          </div>
        </div>

        {/* Translation Panels */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginBottom: 16,
        }}
          className="translation-grid"
        >
          {/* Source Panel */}
          <div style={{
            backgroundColor: "var(--surface)",
            borderRadius: 16,
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div style={{
              padding: "12px 16px 8px",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.6px" }}>
                {fromLabel}
              </span>
              {sourceText && (
                <button
                  onClick={() => { setSourceText(""); setTranslatedText(""); setError(""); }}
                  style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", padding: "2px 4px", borderRadius: 4, fontSize: 12 }}
                >
                  Clear
                </button>
              )}
            </div>
            <textarea
              value={sourceText}
              onChange={e => setSourceText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Type ${fromLabel} here…`}
              style={{
                flex: 1,
                width: "100%",
                border: "none",
                padding: "16px",
                fontSize: 16,
                lineHeight: 1.6,
                color: "var(--foreground)",
                backgroundColor: "transparent",
                minHeight: 200,
              }}
            />
            <div style={{
              padding: "10px 16px",
              borderTop: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>
                {sourceText.length} characters
              </span>
              <span style={{ fontSize: 11, color: "var(--muted)" }}>
                ⌘↵ to translate
              </span>
            </div>
          </div>

          {/* Output Panel */}
          <div style={{
            backgroundColor: "var(--surface)",
            borderRadius: 16,
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}>
            <div style={{
              padding: "12px 16px 8px",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.6px" }}>
                {toLabel}
              </span>
              {translatedText && (
                <button
                  onClick={handleCopy}
                  style={{
                    background: "none",
                    border: "1px solid var(--border)",
                    cursor: "pointer",
                    color: copied ? "var(--accent)" : "var(--muted)",
                    padding: "3px 10px",
                    borderRadius: 6,
                    fontSize: 12,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    transition: "all 0.15s",
                  }}
                >
                  {copied ? (
                    <>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                      </svg>
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>
            <div style={{
              flex: 1,
              padding: "16px",
              fontSize: 16,
              lineHeight: 1.6,
              minHeight: 200,
              position: "relative",
            }}>
              {isLoading ? (
                <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted)" }}>
                  <div style={{
                    width: 18,
                    height: 18,
                    border: "2px solid var(--border)",
                    borderTopColor: "var(--accent)",
                    borderRadius: "50%",
                    animation: "spin 0.7s linear infinite",
                  }} />
                  <span style={{ fontSize: 14 }}>Translating…</span>
                </div>
              ) : error ? (
                <div style={{
                  backgroundColor: "#fef2f2",
                  border: "1px solid #fecaca",
                  borderRadius: 8,
                  padding: "10px 14px",
                  fontSize: 14,
                  color: "#dc2626",
                  lineHeight: 1.5,
                }} className="fade-in">
                  {error}
                </div>
              ) : translatedText ? (
                <p style={{ margin: 0, color: "var(--foreground)" }} className="fade-in">
                  {translatedText}
                </p>
              ) : (
                <p style={{ margin: 0, color: "#c4c4bc", fontStyle: "italic", fontSize: 15 }}>
                  Translation will appear here…
                </p>
              )}
            </div>
            {translatedText && (
              <div style={{
                padding: "10px 16px",
                borderTop: "1px solid var(--border)",
              }}>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>
                  {translatedText.length} characters
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Translate Button */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
          <button
            onClick={handleTranslate}
            disabled={isLoading || !sourceText.trim()}
            style={{
              backgroundColor: sourceText.trim() ? "var(--accent)" : "#d1d5db",
              color: "white",
              border: "none",
              borderRadius: 12,
              padding: "14px 40px",
              fontSize: 15,
              fontWeight: 600,
              cursor: sourceText.trim() ? "pointer" : "not-allowed",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: 8,
              letterSpacing: "-0.1px",
              boxShadow: sourceText.trim() ? "0 2px 12px rgba(26,107,60,0.3)" : "none",
            }}
            onMouseEnter={e => {
              if (sourceText.trim()) {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--accent-hover)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(26,107,60,0.4)";
              }
            }}
            onMouseLeave={e => {
              if (sourceText.trim()) {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--accent)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 12px rgba(26,107,60,0.3)";
              }
            }}
          >
            {isLoading ? (
              <>
                <div className="spinner" />
                Translating…
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 5h8M7 3v2M3 5c0 5 2 8 4 10M11 5c0 5-2 8-4 10M14 20h7M17.5 18v2"/>
                  <path d="M15 11l2.5 6 2.5-6"/>
                </svg>
                Translate
              </>
            )}
          </button>
        </div>

        {/* Example Phrases */}
        <div>
          <p style={{ textAlign: "center", fontSize: 13, color: "var(--muted)", fontWeight: 500, marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.6px" }}>
            Example phrases
          </p>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            justifyContent: "center",
          }}>
            {EXAMPLES.map((phrase) => (
              <button
                key={phrase.yoruba}
                onClick={() => handleExample(phrase)}
                style={{
                  padding: "9px 18px",
                  borderRadius: 999,
                  border: "1px solid var(--border)",
                  backgroundColor: "var(--surface)",
                  cursor: "pointer",
                  fontSize: 14,
                  color: "var(--foreground)",
                  transition: "all 0.15s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--accent-light)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--surface)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)";
                }}
              >
                <span style={{ fontWeight: 500 }}>{phrase.yoruba}</span>
                <span style={{ color: "#9ca3af", fontSize: 12 }}>·</span>
                <span style={{ color: "#9ca3af", fontSize: 13 }}>{phrase.english}</span>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "20px 24px",
        textAlign: "center",
      }}>
        <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
          Powered by Google Translate · Built with ❤️ for the Yoruba language
        </p>
      </footer>

      <style>{`
        @media (max-width: 640px) {
          .translation-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
