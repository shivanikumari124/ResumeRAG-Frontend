"use client"

import { useState } from "react"
import { api } from "../services/api.js"

export default function UploadResume() {
  const [file, setFile] = useState(null)
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [resumes, setResumes] = useState([])

  async function fetchResumes() {
    const r = await api.get("/resumes")
    setResumes(r.data.items || [])
  }

  async function handleUpload(e) {
    e.preventDefault()
    if (!file) return
    setLoading(true)
    try {
      const form = new FormData()
      form.append("file", file)
      if (name) form.append("name", name)
      await api.post("/resumes/upload", form, { headers: { "Content-Type": "multipart/form-data" } })
      await fetchResumes()
      setFile(null)
      setName("")
    } catch (e) {
      alert(e?.response?.data?.error || e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>Upload Resume</h2>
      <form onSubmit={handleUpload}>
        <div className="form-row">
          <label>Candidate name (optional)</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
        </div>
        <div className="form-row">
          <label>Resume file (PDF or .txt)</label>
          <input type="file" accept=".pdf,.txt,.text" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>

      <h3 style={{ marginTop: 16 }}>Recent Resumes</h3>
      <button onClick={fetchResumes} style={{ marginTop: 8, marginBottom: 8 }}>
        Refresh
      </button>
      <div className="list">
        {resumes.map((r) => (
          <div key={r._id} className="card">
            <div>
              <strong>{r.name || r.filename}</strong>
            </div>
            <div className="small">
              {r.email} • {r.phone}
            </div>
            <div className="small">Skills: {(r.skills || []).join(", ") || "—"}</div>
            <div className="small">Created: {new Date(r.createdAt).toLocaleString()}</div>
          </div>
        ))}
        {!resumes.length && <div className="small">No resumes yet.</div>}
      </div>
    </div>
  )
}
