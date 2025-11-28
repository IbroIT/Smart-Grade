import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { firestore } from '../../services/firebase';

interface AIGrade {
  content: number;
  contentMax: number;
  structure: number;
  structureMax: number;
  grammar: number;
  grammarMax: number;
  total: number;
  totalMax: number;
  percentage: number;
}

interface AIFeedback {
  grade: AIGrade;
  errors: string[];
  recommendations: string[];
  conclusion: string;
}

interface Submission {
  student: { fullName: string; group: string; course: string };
  text: string;
  aiQuestions: Array<{ id: number; question: string }>;
  answersToQuestions: string[];
  aiFeedback: AIFeedback;
}

export const ResultPage: React.FC = () => {
  const navigate = useNavigate();
  const { submissionId } = useParams<{ submissionId: string }>();
  
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSubmission = async () => {
      if (!submissionId) return;
      try {
        const docSnap = await getDoc(doc(firestore, 'submissions', submissionId));
        if (docSnap.exists()) {
          setSubmission(docSnap.data() as Submission);
        } else {
          setError('Результат не найден');
        }
      } catch (err: any) {
        setError(err.message || 'Ошибка при загрузке результата');
      } finally {
        setLoading(false);
      }
    };
    loadSubmission();
  }, [submissionId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Загрузка результатов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">{error}</div>
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Результат не найден</div>
      </div>
    );
  }

  const grade = submission.aiFeedback?.grade;
  const percentage = grade?.percentage || 0;
  const gradeColor = percentage >= 80 ? 'green' : percentage >= 60 ? 'yellow' : 'red';

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-800">Результаты оценки</h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {/* Grade Card */}
          <div className={`bg-${gradeColor}-50 border-2 border-${gradeColor}-200 rounded-lg shadow p-8 text-center`}>
            <h2 className={`text-4xl font-bold text-${gradeColor}-700 mb-2`}>
              {percentage}%
            </h2>
            <p className={`text-${gradeColor}-600 text-lg`}>
              {percentage >= 80 ? 'Отлично!' : percentage >= 60 ? 'Хорошо' : 'Нужно улучшить'}
            </p>
          </div>

          {/* Detailed Grades */}
          {grade && (
            <div className="bg-white rounded-lg shadow p-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Детальная оценка</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-gray-700">Содержание</span>
                  <span className="font-bold text-lg">
                    {grade.content}/{grade.contentMax}
                  </span>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(grade.content / grade.contentMax) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-gray-700">Структура</span>
                  <span className="font-bold text-lg">
                    {grade.structure}/{grade.structureMax}
                  </span>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${(grade.structure / grade.structureMax) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Грамматика</span>
                  <span className="font-bold text-lg">
                    {grade.grammar}/{grade.grammarMax}
                  </span>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: `${(grade.grammar / grade.grammarMax) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Feedback */}
          {submission.aiFeedback && (
            <>
              {submission.aiFeedback.errors.length > 0 && (
                <div className="bg-red-50 border-l-4 border-red-500 rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold text-red-800 mb-4">Найденные ошибки</h3>
                  <ul className="space-y-2">
                    {submission.aiFeedback.errors.map((error, idx) => (
                      <li key={idx} className="text-red-700 flex items-start">
                        <span className="mr-3">•</span>
                        <span>{error}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {submission.aiFeedback.recommendations.length > 0 && (
                <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-4">Рекомендации</h3>
                  <ul className="space-y-2">
                    {submission.aiFeedback.recommendations.map((rec, idx) => (
                      <li key={idx} className="text-blue-700 flex items-start">
                        <span className="mr-3">💡</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {submission.aiFeedback.conclusion && (
                <div className="bg-gray-50 border-l-4 border-gray-500 rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Заключение</h3>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {submission.aiFeedback.conclusion}
                  </p>
                </div>
              )}
            </>
          )}

          {/* Questions and Answers Review */}
          {submission.aiQuestions && submission.aiQuestions.length > 0 && (
            <div className="bg-white rounded-lg shadow p-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Вопросы и ваши ответы</h3>
              <div className="space-y-6">
                {submission.aiQuestions.map((question, idx) => (
                  <div key={question.id} className="border-l-4 border-indigo-500 pl-6">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {idx + 1}. {question.question}
                    </h4>
                    <p className="text-gray-700 bg-gray-50 p-4 rounded">
                      {submission.answersToQuestions[idx] || 'Нет ответа'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/student/tasks')}
              className="flex-1 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
            >
              Вернуться к заданиям
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-400 transition"
            >
              Скачать результаты
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
