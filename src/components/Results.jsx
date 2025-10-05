export default function Results({ items = [] }) {
  if (!items.length) {
    return (
      <div className="card" style={{ opacity: 0.8 }}>
        No results yet.
      </div>
    )
  }
  return (
    <div className="stack">
      {items.map(({ resume, score }) => (
        <div className="card" key={resume._id}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div>
              <strong style={{ fontSize: 18 }}>{resume.name}</strong>
              {resume.email ? <span style={{ opacity: 0.7 }}> — {resume.email}</span> : null}
            </div>
            <div className="badge">Score {(score * 100).toFixed(1)}%</div>
          </div>
          {resume.skills?.length ? (
            <div style={{ marginTop: 8, opacity: 0.9 }}>
              {resume.skills.map((s) => (
                <span key={s} className="badge">
                  {s}
                </span>
              ))}
            </div>
          ) : null}
          <p style={{ marginTop: 12, opacity: 0.85 }}>
            {(resume.text || "").slice(0, 280)}
            {resume.text?.length > 280 ? "…" : ""}
          </p>
        </div>
      ))}
    </div>
  )
}
