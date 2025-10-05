"use client"

import { useEffect, useState } from "react"
import { createJob, listJobs, getJobMatches } from "../api"
import Results from "./Results"

export default function JobInput() {
  const [title, setTitle] = useState("")
  const [company, setCompany] = useState("")
  const [description, setDescription] = useState("")
  const [jobs, setJobs] = useState([])
  const [selectedJob, setSelectedJob] = useState("")
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  async function refreshJobs() {
    const data = await listJobs()
    setJobs(data)
    if (data.length && !selectedJob) setSelectedJob(data[0]._id)
  }

  useEffect(() => {
    refreshJobs()
  }, [])

  async function handleCreate(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const job = await createJob({ title, company, description })
      await refreshJobs()
      setTitle("")
      setCompany("")
      setDescription("")
      setSelectedJob(job._id)
      alert("Job created!")
    } finally {
      setLoading(false)
    }
  }

  async function handleMatch() {
    if (!selectedJob) return
    setLoading(true)
    try {
      const data = await getJobMatches(selectedJob, 10)
      setResults(data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="stack">
      <form className="card stack" onSubmit={handleCreate}>
        <h2 style={{ margin: 0 }}>Add Job</h2>
        <div className="row" style={{ gap: 16 }}>
          <input
            className="input"
            placeholder="Job title*"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input className="input" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>
        <textarea
          className="textarea"
          placeholder="Job description*"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <div className="row" style={{ justifyContent: "flex-end" }}>
          <button disabled={loading} className="button">
            {loading ? "Saving…" : "Save Job"}
          </button>
        </div>
      </form>

      <div className="card stack">
        <h3 style={{ margin: 0 }}>Match Resumes</h3>
        <div className="row" style={{ gap: 12 }}>
          <select className="select" value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)}>
            <option value="">Select a job…</option>
            {jobs.map((j) => (
              <option key={j._id} value={j._id}>
                {j.title} {j.company ? `@ ${j.company}` : ""}
              </option>
            ))}
          </select>
          <button className="button secondary" disabled={!selectedJob || loading} onClick={handleMatch}>
            {loading ? "Matching…" : "Find Matches"}
          </button>
        </div>
        <Results items={results} />
      </div>
    </div>
  )
}
