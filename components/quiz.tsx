'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { ChevronRight } from 'lucide-react'

export interface QuizQuestion {
  question: string
  options: string[]
  answer: number
}

interface QuizProps {
  questions: QuizQuestion[]
}

export function Quiz({ questions }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)

  const handleAnswerClick = (index: number) => {
    if (answered) return

    setSelectedAnswer(index)
    setAnswered(true)

    if (index === questions[currentQuestion].answer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    const nextQuestion = currentQuestion + 1
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setShowScore(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowScore(false)
    setSelectedAnswer(null)
    setAnswered(false)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {showScore ? (
        <Card className="p-12 bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/30 text-center space-y-8 animate-in fade-in">
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-2">
              Kết quả của bạn
            </h3>
            <p className="text-lg text-muted-foreground">
              Bạn đã trả lời đúng {score} trên {questions.length} câu hỏi
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-white">
                  {Math.round((score / questions.length) * 100)}%
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-muted-foreground">
              {score === questions.length
                ? '🎉 Xuất sắc! Bạn hiểu rõ về tư tưởng của Hồ Chí Minh!'
                : score >= questions.length * 0.8
                ? '👏 Rất tốt! Bạn nắm vững kiến thức chính.'
                : score >= questions.length * 0.6
                ? '✓ Khá tốt! Bạn có hiểu biết nhất định, hãy ôn lại những phần còn thiếu.'
                : 'Bạn nên xem lại nội dung để hiểu rõ hơn.'}
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
          >
            Làm lại bài quiz
          </button>
        </Card>
      ) : (
        <div className="space-y-6 animate-in fade-in">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">
                Câu {currentQuestion + 1} / {questions.length}
              </span>
              <span className="text-sm font-medium text-primary">
                Điểm: {score}
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <Card className="p-8 border-2 border-secondary/50 bg-gradient-to-br from-card to-secondary/20">
            <h3 className="text-2xl font-bold text-foreground mb-8 leading-relaxed">
              {questions[currentQuestion].question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(index)}
                  disabled={answered}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 font-medium ${
                    selectedAnswer === index
                      ? index === questions[currentQuestion].answer
                        ? 'border-green-500 bg-green-50/50 text-foreground'
                        : 'border-red-500 bg-red-50/50 text-foreground'
                      : answered &&
                        index === questions[currentQuestion].answer
                      ? 'border-green-500 bg-green-50/50 text-foreground'
                      : 'border-secondary/50 bg-background hover:border-primary/50 hover:bg-primary/5 cursor-pointer'
                  } ${answered ? 'cursor-not-allowed' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAnswer === index
                          ? index === questions[currentQuestion].answer
                            ? 'border-green-500 bg-green-500'
                            : 'border-red-500 bg-red-500'
                          : answered &&
                            index === questions[currentQuestion].answer
                          ? 'border-green-500 bg-green-500'
                          : 'border-secondary/50'
                      }`}
                    >
                      {selectedAnswer === index ||
                      (answered &&
                        index === questions[currentQuestion].answer) ? (
                        <span className="text-white text-sm font-bold">
                          {index === questions[currentQuestion].answer
                            ? '✓'
                            : '✕'}
                        </span>
                      ) : null}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Feedback and Next Button */}
            {answered && (
              <div className="mt-8 space-y-4">
                <div
                  className={`p-4 rounded-lg ${
                    selectedAnswer === questions[currentQuestion].answer
                      ? 'bg-green-50 border border-green-300 text-green-800'
                      : 'bg-red-50 border border-red-300 text-red-800'
                  }`}
                >
                  {selectedAnswer === questions[currentQuestion].answer
                    ? '✓ Chính xác!'
                    : '✕ Sai rồi. Hãy xem lại nội dung bài viết.'}
                </div>
                <button
                  onClick={handleNext}
                  className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold flex items-center justify-center gap-2"
                >
                  {currentQuestion === questions.length - 1
                    ? 'Xem kết quả'
                    : 'Câu tiếp theo'}
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
