"use client"

import { useEffect, useState } from "react"
import { api } from "../services/api.js"
import { Link } from "react-router-dom"

export default function Jobs() {
  const [title, setTitle] = useState("")
  const [company, setCompany] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [jobs, setJobs] = useState([])

  async function fetchJobs() {
    const r = await api.get("/jobs")
    setJobs(r.data.items || [])
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  async function createJob(e) {
    e.preventDefault()
    if (!title || !description) return alert("Title and description are required")
    setLoading(true)
    try {
      await api.post("/jobs", { title, company, description })
      setTitle("")
      setCompany("")
      setDescription("")
      await fetchJobs()
    } catch (e) {
      alert(e?.response?.data?.error || e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>Create Job</h2>
      <form onSubmit={createJob}>
        <div className="form-row">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Software Engineer" />
        </div>
        <div className="form-row">
          <label>Company (optional)</label>
          <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="ACME Inc." />
        </div>
        <div className="form-row">
          <label>Description</label>
          <textarea
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Responsibilities, requirements, tech stack..."
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Job"}
        </button>
      </form>

      <h3 style={{ marginTop: 16 }}>Jobs</h3>
      <div className="list">
        {jobs.map((j) => (
          <div key={j._id} className="card">
            <div>
              <strong>{j.title}</strong> {j.company ? `— ${j.company}` : ""}
            </div>
            <div className="small">{new Date(j.createdAt).toLocaleString()}</div>
            <p className="small" style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
              {j.description}
            </p>
            <div style={{ marginTop: 8 }}>
              <Link to={`/match/${j._id}`}>View Matches</Link>
            </div>
          </div>
        ))}
        {!jobs.length && <div className="small">No jobs yet.</div>}
      </div>
    </div>
  )
}
