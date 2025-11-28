import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { doc, updateDoc } from 'firebase/firestore';
import { firestore } from '../../services/firebase';
import { gradeAssignment } from '../../services/gemini';

interface LocationState {
  aiQuestions: Array<{ id: number; question: string }>;
  submissionId: string;
  studentAnswer: string;
}

export const AnswerQuestions: React.FC = () => {
  const navigate = useNavigate();
  const { submissionId } = useParams<{ submissionId: string }>();
  const location = useLocation();
  const state = location.state as LocationState;
  
  const [answers, setAnswers] = useState<string[]>(['', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!submissionId || !state?.aiQuestions) {
        setError('Ошибка: данные не загружены');
        setLoading(false);
        return;
      }

      // Get submission details
      const submissionRef = doc(firestore, 'submissions', submissionId);
      
      // Grade the assignment
      const feedback = await gradeAssignment(
        'Student Assignment',
        state.studentAnswer || 'No answer provided',
        answers
      );

      // Update submission with answers and feedback
      await updateDoc(submissionRef, {
        answersToQuestions: answers,
        aiFeedback: feedback,
        aiQuestions: state.aiQuestions
      });

      // Navigate to results
      navigate(`/student/result/${submissionId}`, {
        state: { feedback, answers }
      });
    } catch (err: any) {
      setError(err.message || 'Ошибка при обработке ответов');
    } finally {
      setLoading(false);
    }
  };

  if (!state?.aiQuestions) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Ошибка: вопросы не загружены</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-800">Ответьте на вопросы</h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow p-8">
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Система ИИ сгенерировала 3 вопроса для проверки вашего ответа
            </h2>
            <p className="text-gray-600">
              Пожалуйста, ответьте на все вопросы развёрнуто. Ваши ответы помогут оценить глубину понимания темы.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {state.aiQuestions.map((question, idx) => (
              <div key={question.id} className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white font-bold">
                      {idx + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      {question.question}
                    </h3>
                    <textarea
                      value={answers[idx]}
                      onChange={(e) => handleAnswerChange(idx, e.target.value)}
                      required
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Напишите подробный ответ..."
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Минимум 50 символов
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading || answers.some(a => a.trim().length < 50)}
                className="flex-1 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition"
              >
                {loading ? 'Обработка...' : 'Получить оценку'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/student/tasks')}
                className="flex-1 bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-400 transition"
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
