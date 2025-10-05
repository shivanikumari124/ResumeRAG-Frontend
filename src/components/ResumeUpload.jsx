"use client"

import { useState } from "react"
import { uploadResume } from "../api"

export default function ResumeUpload({ onUploaded }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [skills, setSkills] = useState("")
  const [file, setFile] = useState(null)
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await uploadResume({ name, email, skills, file, text })
      onUploaded?.(res)
      setName("")
      setEmail("")
      setSkills("")
      setFile(null)
      setText("")
      alert("Resume uploaded!")
    } catch (e) {
      setError(e?.response?.data?.error || e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card stack">
      <h2 style={{ margin: 0 }}>Upload Resume</h2>
      <div className="row" style={{ gap: 16 }}>
        <input
          className="input"
          placeholder="Full name*"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <input
        className="input"
        placeholder="Skills (comma separated)"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />
      <div className="row" style={{ gap: 16, alignItems: "flex-start" }}>
        <input
          className="input"
          type="file"
          accept=".pdf,.txt"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <span style={{ opacity: 0.7 }}>(or paste plain text)</span>
      </div>
      <textarea
        className="textarea"
        placeholder="Paste resume text here (optional if uploading a file)"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {error && (
        <div className="card" style={{ borderColor: "#991b1b", color: "#fecaca", background: "#450a0a" }}>
          {error}
        </div>
      )}
      <div className="row" style={{ justifyContent: "flex-end" }}>
        <button disabled={loading} className="button">
          {loading ? "Uploading…" : "Upload"}
        </button>
      </div>
    </form>
  )
}
