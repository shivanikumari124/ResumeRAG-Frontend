"use client"

import { useState } from "react"
import ResumeUpload from "../components/ResumeUpload"
import { listResumes } from "../api"

export default function Upload() {
  const [resumes, setResumes] = useState([])

  async function refresh() {
    const data = await listResumes()
    setResumes(data)
  }

  return (
    <div className="stack">
      <ResumeUpload onUploaded={refresh} />
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Recent Resumes</h3>
        <ul>
          {resumes.map((r) => (
            <li key={r._id} style={{ marginBottom: 6 }}>
              <strong>{r.name}</strong> {r.email ? <span style={{ opacity: 0.7 }}>— {r.email}</span> : null}
              {r.skills?.length ? <span style={{ marginLeft: 8, opacity: 0.8 }}>({r.skills.join(", ")})</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
