function HistoryList({ history }) {
  return (
    <section className="card history-card">
      <h2>Answer History</h2>

      {history.length === 0 ? (
        <p className="empty-history">No attempts yet. Try your first question!</p>
      ) : (
        <ul className="history-list">
          {history.map((entry) => (
            <li key={entry.id} className="history-item">
              <span className={entry.isCorrect ? 'result ok' : 'result bad'}>
                {entry.isCorrect ? '✓' : '✗'}
              </span>
              <span className="history-text">
                {entry.problem} = {entry.correctAnswer} (You: {entry.userAnswer})
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default HistoryList
