function ScoreBoard({ score, totalQuestions, accuracy, streak }) {
  return (
    <section className="scoreboard-grid">
      <div className="card stat-card">
        <p className="label">Current Score</p>
        <p className="value">{score}</p>
      </div>
      <div className="card stat-card">
        <p className="label">Total Questions</p>
        <p className="value">{totalQuestions}</p>
      </div>
      <div className="card stat-card">
        <p className="label">Accuracy %</p>
        <p className="value">{accuracy}%</p>
      </div>
      <div className="card stat-card">
        <p className="label">Current Win Streak</p>
        <p className="value">{streak}</p>
      </div>
    </section>
  )
}

export default ScoreBoard
