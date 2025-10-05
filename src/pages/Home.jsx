"use client"

import { useEffect, useState } from "react"
import { fetchHealth, listResumes, listJobs } from "../api"

export default function Home() {
  const [health, setHealth] = useState(null)
  const [resumes, setResumes] = useState([])
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    fetchHealth()
      .then(setHealth)
      .catch(() => setHealth(null))
    listResumes()
      .then(setResumes)
      .catch(() => setResumes([]))
    listJobs()
      .then(setJobs)
      .catch(() => setJobs([]))
  }, [])

  return (
    <div className="stack">
      <div className="card">
        <h1 style={{ marginTop: 0, marginBottom: 8 }}>
          <span style={{ color: "var(--color-primary)" }}>Resume</span>RAG
        </h1>
        <p style={{ opacity: 0.85 }}>
          Upload resumes (PDF/TXT), add job descriptions, and instantly match candidates using embeddings + cosine
          similarity.
        </p>
        {health ? (
          <div className="badge">Backend OK: {new Date(health.time).toLocaleTimeString()}</div>
        ) : (
          <div className="badge" style={{ background: "#7c2d12" }}>
            Backend Unreachable
          </div>
        )}
      </div>

      <div className="row" style={{ gap: 16, alignItems: "stretch" }}>
        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ marginTop: 0 }}>Resumes</h3>
          <div style={{ opacity: 0.8 }}>{resumes.length} uploaded</div>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ marginTop: 0 }}>Jobs</h3>
          <div style={{ opacity: 0.8 }}>{jobs.length} posted</div>
        </div>
      </div>
    </div>
  )
}
