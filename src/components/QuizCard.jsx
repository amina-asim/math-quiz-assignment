import { useEffect, useRef } from 'react'

function QuizCard({
  problem,
  userInput,
  onInputChange,
  onSubmit,
  timeLeft,
  questionId,
  shouldShake,
}) {
  const questionText = `${problem.firstNumber} ${problem.operator} ${problem.secondNumber}`
  const inputRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit()
  }

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [questionId])

  return (
    <section className={`card quiz-card ${shouldShake ? 'shake' : ''}`}>
      <p className="label">Solve this problem</p>
      <p className="timer">Time Left: {timeLeft}s</p>
      <p className="problem">{questionText}</p>

      <form onSubmit={handleSubmit} className="quiz-form">
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          value={userInput}
          onChange={(event) => onInputChange(event.target.value)}
          placeholder="Type your answer"
          className="answer-input"
          aria-label="Answer input"
        />
        <button type="submit" className="check-button">
          Check Answer
        </button>
      </form>
    </section>
  )
}

export default QuizCard
