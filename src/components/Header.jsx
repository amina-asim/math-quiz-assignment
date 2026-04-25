function Header({ selectedDifficulty, onDifficultyChange }) {
  return (
    <header className="card header-card">
      <h1>Smart Student Math Quiz</h1>
      <p>Solve each question and keep improving your score!</p>
      <div className="difficulty-switch">
        <button
          type="button"
          className={`difficulty-button ${
            selectedDifficulty === 'grade1' ? 'active' : ''
          }`}
          onClick={() => onDifficultyChange('grade1')}
        >
          Grade 1
        </button>
        <button
          type="button"
          className={`difficulty-button ${
            selectedDifficulty === 'grade3' ? 'active' : ''
          }`}
          onClick={() => onDifficultyChange('grade3')}
        >
          Grade 3
        </button>
      </div>
    </header>
  )
}

export default Header
