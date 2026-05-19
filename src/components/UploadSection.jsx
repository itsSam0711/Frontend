// src/components/UploadSection.jsx
import { useState, useRef } from "react";

const API_BASE = "http://localhost:8000";
const POLL_INTERVAL_MS = 2000; // Poll every 2 seconds

export default function UploadSection() {
  const [file, setFile]           = useState(null);
  const [dragOver, setDragOver]   = useState(false);
  const [status, setStatus]       = useState("idle"); // idle | uploading | processing | done | error
  const [progress, setProgress]   = useState(0);
  const [result, setResult]       = useState(null);
  const [errorMsg, setErrorMsg]   = useState("");
  const fileInputRef              = useRef(null);
  const pollRef                   = useRef(null);

  // ── File Validation ──────────────────────────────────────────────────────
  const validateFile = (f) => {
    const allowedTypes = ["video/mp4", "video/avi", "video/quicktime", "video/x-matroska", "video/webm"];
    const allowedExts  = /\.(mp4|avi|mov|mkv|webm)$/i;
    const maxSize      = 200 * 1024 * 1024; // 200MB

    if (!allowedTypes.includes(f.type) && !allowedExts.test(f.name)) {
      return "Only video files are allowed (MP4, AVI, MOV, MKV, WEBM)";
    }
    if (f.size > maxSize) {
      return `File too large (${(f.size / 1024 / 1024).toFixed(1)} MB). Maximum: 200 MB`;
    }
    if (f.size === 0) {
      return "File is empty. Please choose a valid video.";
    }
    return null;
  };

  // ── Handle File Selection ────────────────────────────────────────────────
  const handleFile = (f) => {
    const err = validateFile(f);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setFile(f);
    setErrorMsg("");
    setResult(null);
    setStatus("idle");
  };

  const onFileChange  = (e) => { if (e.target.files[0]) handleFile(e.target.files[0]); };

  // ── Drag & Drop ──────────────────────────────────────────────────────────
  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  };

  // ── Poll Backend for Results ─────────────────────────────────────────────
  const pollStatus = (jobId) => {
    pollRef.current = setInterval(async () => {
      try {
        const res  = await fetch(`${API_BASE}/status/${jobId}`);
        const data = await res.json();

        setProgress(data.progress || 0);

        if (data.status === "done") {
          clearInterval(pollRef.current);
          setResult(data.result);
          setStatus("done");
        } else if (data.status === "error") {
          clearInterval(pollRef.current);
          setErrorMsg(data.result?.error || "Analysis failed on the server.");
          setStatus("error");
        }
      } catch {
        clearInterval(pollRef.current);
        setErrorMsg("Lost connection to server. Is the backend running?");
        setStatus("error");
      }
    }, POLL_INTERVAL_MS);
  };

  // ── Upload & Trigger Analysis ────────────────────────────────────────────
  const handleUpload = async () => {
    if (!file) return;

    setStatus("uploading");
    setProgress(0);
    setResult(null);
    setErrorMsg("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${API_BASE}/upload`, {
        method : "POST",
        body   : formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Upload failed.");
      }

      const data = await res.json();
      setStatus("processing");
      pollStatus(data.job_id);

    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Upload failed. Make sure backend is running on port 8000.");
    }
  };

  // ── Reset Everything ─────────────────────────────────────────────────────
  const handleReset = () => {
    clearInterval(pollRef.current);
    setFile(null);
    setStatus("idle");
    setProgress(0);
    setResult(null);
    setErrorMsg("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // ── Helpers ──────────────────────────────────────────────────────────────
  const isFake       = result?.verdict === "FAKE";
  const verdictColor = isFake ? "#ff4444" : "#00cc66";
  const verdictEmoji = isFake ? "🚨" : "✅";

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>🔍 DeepFake Detector</h2>
      <p style={styles.subheading}>
        Upload a video (max 200 MB) — our AI analyzes it frame-by-frame using MesoNet.
      </p>

      {/* ── Drop Zone ── */}
      {(status === "idle" || status === "error") && (
        <div
          onDrop={onDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          style={{
            ...styles.dropZone,
            borderColor : dragOver ? "#6c63ff" : file ? "#00cc66" : "#444",
            background  : dragOver ? "rgba(108,99,255,0.06)" : "transparent",
          }}
        >
          <div style={{ fontSize: "52px" }}>📹</div>
          <p style={{ color: file ? "#00cc66" : "#aaa", marginTop: "12px", fontSize: "15px" }}>
            {file
              ? `✅  ${file.name}  (${(file.size / 1024 / 1024).toFixed(1)} MB)`
              : "Drag & drop a video here, or click to browse"}
          </p>
          <p style={{ color: "#555", fontSize: "12px", marginTop: "6px" }}>
            MP4 · AVI · MOV · MKV · WEBM — max 200 MB
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={onFileChange}
            style={{ display: "none" }}
          />
        </div>
      )}

      {/* ── Error Banner ── */}
      {errorMsg && (
        <div style={styles.errorBanner}>
          ⚠️ {errorMsg}
        </div>
      )}

      {/* ── Action Buttons ── */}
      {file && status === "idle" && (
        <div style={styles.btnRow}>
          <button onClick={handleUpload} style={btn("#6c63ff")}>
            🚀 Analyze Video
          </button>
          <button onClick={handleReset} style={btn("#333")}>
            ✖ Remove
          </button>
        </div>
      )}

      {/* Retry after error */}
      {status === "error" && (
        <div style={styles.btnRow}>
          <button onClick={handleReset} style={btn("#333")}>
            🔄 Try Again
          </button>
        </div>
      )}

      {/* ── Progress Bar ── */}
      {(status === "uploading" || status === "processing") && (
        <div style={{ marginTop: "32px" }}>
          <p style={{ textAlign: "center", color: "#ccc", marginBottom: "12px", fontSize: "15px" }}>
            {status === "uploading"
              ? "⬆️  Uploading video to server..."
              : `🧠  Analyzing frames with MesoNet...  ${progress}%`}
          </p>

          {/* Bar track */}
          <div style={styles.barTrack}>
            <div style={{
              ...styles.barFill,
              width: `${status === "uploading" ? 8 : progress}%`,
            }} />
          </div>

          <p style={{ textAlign: "center", color: "#555", fontSize: "12px", marginTop: "10px" }}>
            ⏱ This may take 20–90 seconds depending on video length
          </p>
        </div>
      )}

      {/* ── Result Card ── */}
      {status === "done" && result && (
        <div style={{ ...styles.resultCard, borderColor: verdictColor }}>

          {/* Verdict header */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <div style={{ fontSize: "72px", lineHeight: 1 }}>{verdictEmoji}</div>
            <h2 style={{ color: verdictColor, fontSize: "2.2rem", margin: "12px 0 6px" }}>
              {result.verdict}
            </h2>
            <p style={{ color: "#bbb", fontSize: "1rem" }}>
              <strong style={{ color: verdictColor }}>{result.confidence.toFixed(1)}%</strong>
              {" "}confidence this video is{" "}
              <strong style={{ color: verdictColor }}>{result.verdict.toLowerCase()}</strong>
            </p>
            {result.model_used && (
              <p style={{ color: "#555", fontSize: "12px", marginTop: "4px" }}>
                Model: {result.model_used}
              </p>
            )}
          </div>

          {/* Real ←→ Fake gradient bar */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#666", fontSize: "12px", marginBottom: "6px" }}>
              <span>◀ Real</span>
              <span>Fake ▶</span>
            </div>
            <div style={styles.barTrack}>
              <div style={{
                height     : "100%",
                width      : `${result.fake_probability * 100}%`,
                background : "linear-gradient(90deg, #00cc66, #ffcc00, #ff4444)",
                borderRadius: "8px",
                transition : "width 0.6s ease",
              }} />
            </div>
            <p style={{ textAlign: "center", color: "#666", fontSize: "12px", marginTop: "6px" }}>
              Fake probability: {(result.fake_probability * 100).toFixed(1)}%
            </p>
          </div>

          {/* Stats grid */}
          <div style={styles.statsGrid}>
            {[
              ["Frames Analyzed", result.frames_analyzed],
              ["Total Frames",    result.total_frames],
              ["Duration",        `${result.duration_sec}s`],
              ["FPS",             result.fps],
              ["Anomaly Score",   `${(result.anomaly_score * 100).toFixed(1)}%`],
              ["Fake Score",      `${(result.fake_probability * 100).toFixed(1)}%`],
            ].map(([label, value]) => (
              <div key={label} style={styles.statBox}>
                <div style={{ color: "#555", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  {label}
                </div>
                <div style={{ color: "#fff", fontWeight: "700", fontSize: "18px", marginTop: "4px" }}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          {/* Analyze another */}
          <button onClick={handleReset} style={{ ...btn("#222"), width: "100%", marginTop: "24px", border: "1px solid #333" }}>
            🔄 Analyze Another Video
          </button>
        </div>
      )}
    </section>

    
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  section: {
    padding   : "48px 24px",
    maxWidth  : "680px",
    margin    : "10% auto",
    fontFamily: "system-ui, -apple-system, sans-serif",
    color     : "#fff",
  },
  heading: {
    textAlign   : "center",
    fontSize    : "1.8rem",
    marginBottom: "8px",
    fontWeight  : "700",
  },
  subheading: {
    textAlign   : "center",
    color       : "#888",
    marginBottom: "32px",
    fontSize    : "14px",
    lineHeight  : "1.5",
  },
  dropZone: {
    border        : "2px dashed #444",
    borderRadius  : "14px",
    padding       : "52px 24px",
    textAlign     : "center",
    cursor        : "pointer",
    transition    : "border-color 0.2s, background 0.2s",
  },
  errorBanner: {
    background  : "rgba(255,68,68,0.08)",
    border      : "1px solid #ff4444",
    borderRadius: "8px",
    padding     : "12px 16px",
    marginTop   : "16px",
    color       : "#ff8888",
    fontSize    : "14px",
  },
  btnRow: {
    display       : "flex",
    gap           : "12px",
    marginTop     : "20px",
    justifyContent: "center",
  },
  barTrack: {
    background  : "#1e1e1e",
    borderRadius: "8px",
    overflow    : "hidden",
    height      : "10px",
    border      : "1px solid #2a2a2a",
  },
  barFill: {
    height      : "100%",
    background  : "linear-gradient(90deg, #6c63ff, #a29bfe)",
    borderRadius: "8px",
    transition  : "width 0.5s ease",
  },
  resultCard: {
    marginTop   : "32px",
    border      : "1px solid",
    borderRadius: "14px",
    padding     : "32px",
    background  : "#0d0d0d",
  },
  statsGrid: {
    display            : "grid",
    gridTemplateColumns: "1fr 1fr",
    gap                : "10px",
  },
  statBox: {
    background  : "#1a1a1a",
    borderRadius: "10px",
    padding     : "14px 16px",
    border      : "1px solid #222",
  },
};

// ── Button style helper ───────────────────────────────────────────────────────
const btn = (bg) => ({
  background  : bg,
  color       : "#fff",
  border      : "none",
  borderRadius: "8px",
  padding     : "12px 28px",
  fontSize    : "14px",
  fontWeight  : "600",
  cursor      : "pointer",
  transition  : "opacity 0.2s",
});