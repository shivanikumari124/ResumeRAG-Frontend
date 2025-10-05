import JobInput from "../components/JobInput"

export default function Match() {
  return (
    <div className="stack">
      <JobInput />
      <div className="card" style={{ opacity: 0.8 }}>
        Tip: Create a job and click "Find Matches" to see top candidates ranked by semantic similarity.
      </div>
    </div>
  )
}
