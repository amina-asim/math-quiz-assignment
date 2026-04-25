import { useEffect, useState } from 'react'
import Confetti from 'react-confetti'
import './App.css'
import Header from './components/Header'
import ScoreBoard from './components/ScoreBoard'
import QuizCard from './components/QuizCard'
import HistoryList from './components/HistoryList'

const GRADE_1 = 'grade1'
const GRADE_3 = 'grade3'
const ROUND_TIME_SECONDS = 30

const getRandomNumber = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min

const generateProblem = (difficulty) => {
  if (difficulty === GRADE_1) {
    const operator = Math.random() < 0.5 ? '+' : '-'
    let firstNumber = getRandomNumber(1, 20)
    let secondNumber = getRandomNumber(1, 20)

    if (operator === '-' && secondNumber > firstNumber) {
      ;[firstNumber, secondNumber] = [secondNumber, firstNumber]
    }

    return {
      firstNumber,
      secondNumber,
      operator,
      answer:
        operator === '+'
          ? firstNumber + secondNumber
          : firstNumber - secondNumber,
    }
  }

  if (difficulty === GRADE_3) {
    const operator = Math.random() < 0.5 ? '×' : '÷'
    let firstNumber = getRandomNumber(1, 100)
    let secondNumber = getRandomNumber(1, 100)

    if (operator === '÷') {
      secondNumber = getRandomNumber(1, 12)
      const quotient = getRandomNumber(1, 12)
      firstNumber = secondNumber * quotient
    }

    return {
      firstNumber,
      secondNumber,
      operator,
      answer:
        operator === '×'
          ? firstNumber * secondNumber
          : firstNumber / secondNumber,
    }
  }

  const operator = '+'
  let firstNumber = getRandomNumber(1, 100)
  let secondNumber = getRandomNumber(1, 100)

  return {
    firstNumber,
    secondNumber,
    operator,
    answer: firstNumber + secondNumber,
  }
}

function App() {
  const [difficulty, setDifficulty] = useState(GRADE_1)
  const [currentProblem, setCurrentProblem] = useState(() => generateProblem(GRADE_1))
  const [questionId, setQuestionId] = useState(0)
  const [userInput, setUserInput] = useState('')
  const [score, setScore] = useState(0)
  const [history, setHistory] = useState([])
  const [streak, setStreak] = useState(0)
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_SECONDS)
  const [showConfetti, setShowConfetti] = useState(false)
  const [shakeQuizCard, setShakeQuizCard] = useState(false)
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  const accuracy = history.length
    ? Math.round((score / history.length) * 100)
    : 0

  const createNewQuestion = (targetDifficulty = difficulty) => {
    setCurrentProblem(generateProblem(targetDifficulty))
    setQuestionId((previousId) => previousId + 1)
    setTimeLeft(ROUND_TIME_SECONDS)
    setUserInput('')
  }

  const registerAttempt = ({ isCorrect, userAnswer }) => {
    if (isCorrect) {
      setScore((previousScore) => previousScore + 1)
      setStreak((previousStreak) => previousStreak + 1)
      setShowConfetti(true)
    } else {
      setStreak(0)
      setShakeQuizCard(true)
    }

    const attempt = {
      id: crypto.randomUUID(),
      problem: `${currentProblem.firstNumber} ${currentProblem.operator} ${currentProblem.secondNumber}`,
      userAnswer,
      correctAnswer: currentProblem.answer,
      isCorrect,
    }

    setHistory((previousHistory) => [attempt, ...previousHistory])
    createNewQuestion()
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime <= 1) {
          clearInterval(timer)
          setStreak(0)
          setShakeQuizCard(true)
          setHistory((previousHistory) => [
            {
              id: crypto.randomUUID(),
              problem: `${currentProblem.firstNumber} ${currentProblem.operator} ${currentProblem.secondNumber}`,
              userAnswer: 'No answer',
              correctAnswer: currentProblem.answer,
              isCorrect: false,
            },
            ...previousHistory,
          ])
          setCurrentProblem(generateProblem(difficulty))
          setQuestionId((previousId) => previousId + 1)
          setTimeLeft(ROUND_TIME_SECONDS)
          setUserInput('')
          return 0
        }
        return previousTime - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [questionId, currentProblem, difficulty])

  useEffect(() => {
    if (!showConfetti) {
      return
    }

    const timeoutId = setTimeout(() => setShowConfetti(false), 1400)
    return () => clearTimeout(timeoutId)
  }, [showConfetti])

  useEffect(() => {
    if (!shakeQuizCard) {
      return
    }

    const timeoutId = setTimeout(() => setShakeQuizCard(false), 450)
    return () => clearTimeout(timeoutId)
  }, [shakeQuizCard])

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleDifficultyChange = (nextDifficulty) => {
    setDifficulty(nextDifficulty)
    createNewQuestion(nextDifficulty)
    setShakeQuizCard(false)
    setShowConfetti(false)
  }

  const handleCheckAnswer = () => {
    if (userInput.trim() === '') {
      return
    }

    const parsedAnswer = Number(userInput)
    if (Number.isNaN(parsedAnswer)) {
      return
    }

    registerAttempt({
      isCorrect: parsedAnswer === currentProblem.answer,
      userAnswer: parsedAnswer,
    })
  }

  return (
    <main className="app-shell">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
        />
      )}

      <Header
        selectedDifficulty={difficulty}
        onDifficultyChange={handleDifficultyChange}
      />
      <ScoreBoard
        score={score}
        totalQuestions={history.length}
        accuracy={accuracy}
        streak={streak}
      />
      <QuizCard
        problem={currentProblem}
        userInput={userInput}
        onInputChange={setUserInput}
        onSubmit={handleCheckAnswer}
        timeLeft={timeLeft}
        questionId={questionId}
        shouldShake={shakeQuizCard}
      />
      <HistoryList history={history} />
    </main>
  )
}

export default App
