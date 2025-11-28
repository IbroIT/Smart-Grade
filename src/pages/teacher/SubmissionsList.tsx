import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { collection, query, onSnapshot, doc, getDoc } from 'firebase/firestore';
import { firestore } from '../../services/firebase';

interface Submission {
  id: string;
  taskId: string;
  studentName: string;
  group: string;
  course: string;
  answer: string;
  text?: string;
  fileUrl?: string;
  aiQuestions?: Array<{ id: number; question: string }>;
  aiFeedback?: {
    grade?: {
      percentage: number;
    };
    errors?: string[];
    recommendations?: string[];
    conclusion?: string;
  };
  answersToQuestions?: string[];
  submittedAt: string;
  isAnonymous?: boolean;
  graded?: boolean;
  score?: number;
  feedback?: string;
}

interface Task {
  id: string;
  title: string;
}

export const SubmissionsList: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get('taskId');
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

  useEffect(() => {
    const q = query(collection(firestore, 'submissions'));
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      let submissionsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      } as Submission));

      if (taskId) {
        submissionsData = submissionsData.filter(s => s.taskId === taskId);
        const taskDoc = await getDoc(doc(firestore, 'tasks', taskId));
        if (taskDoc.exists()) {
          setTask({ id: taskDoc.id, title: taskDoc.data().title });
        }
      }

      setSubmissions(submissionsData.sort((a, b) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      ));
      setLoading(false);
    });

    return () => unsubscribe();
  }, [taskId]);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/teacher')}
                className="text-indigo-600 hover:text-indigo-700"
              >
                ← Назад
              </button>
              <h1 className="ml-4 text-2xl font-bold text-gray-800">
                {task ? `Работы по "${task.title}"` : 'Все работы'}
              </h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Сданные работы</h2>
            {loading ? (
              <div className="text-gray-600">Загрузка...</div>
            ) : submissions.length === 0 ? (
              <div className="text-gray-600">Нет сданных работ</div>
            ) : (
              <div className="space-y-2">
                {submissions.map((submission) => (
                  <button
                    key={submission.id}
                    onClick={() => setSelectedSubmission(submission)}
                    className={`w-full text-left p-4 rounded-lg transition ${
                      selectedSubmission?.id === submission.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    <div className="font-semibold">{submission.studentName}</div>
                    <div className="text-sm opacity-75">{submission.group}</div>
                    <div className="text-sm opacity-75">
                      {new Date(submission.submittedAt).toLocaleDateString('ru-RU')}
                    </div>
                    <div className={`text-sm font-bold mt-1 ${
                      selectedSubmission?.id === submission.id ? 'text-yellow-300' : 'text-green-600'
                    }`}>
                      {submission.aiFeedback?.grade?.percentage || 0}%
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            {selectedSubmission ? (
              <div className="bg-white rounded-lg shadow p-8 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Информация о студенте</h3>
                  <div className="bg-gray-50 p-4 rounded space-y-2">
                    <p><strong>ФИО:</strong> {selectedSubmission.studentName}</p>
                    <p><strong>Группа:</strong> {selectedSubmission.group}</p>
                    <p><strong>Курс:</strong> {selectedSubmission.course}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Сданная работа</h3>
                  <div className="bg-gray-50 p-4 rounded max-h-40 overflow-y-auto">
                    <p className="text-gray-700 whitespace-pre-wrap">{selectedSubmission.answer || selectedSubmission.text}</p>
                  </div>
                </div>

                {selectedSubmission.aiQuestions && selectedSubmission.aiQuestions.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Вопросы ИИ</h3>
                    <div className="space-y-3">
                      {selectedSubmission.aiQuestions.map((q, idx) => (
                        <div key={q.id} className="bg-blue-50 p-4 rounded">
                          <p className="font-semibold text-blue-900">{q.question}</p>
                          <p className="text-blue-800 mt-2">
                            <strong>Ответ:</strong> {selectedSubmission.answersToQuestions[idx]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSubmission.aiFeedback && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Оценка ИИ</h3>
                    <div className="bg-green-50 p-4 rounded space-y-2">
                      <div className="border-t pt-2 flex justify-between">
                        <span className="font-semibold">Итог:</span>
                        <span className="font-bold text-lg">
                          {selectedSubmission.aiFeedback.grade?.percentage || 0}%
                        </span>
                      </div>
                    </div>

                    {selectedSubmission.aiFeedback.errors && selectedSubmission.aiFeedback.errors.length > 0 && (
                      <div className="mt-4 bg-yellow-50 p-4 rounded">
                        <h4 className="font-semibold text-yellow-900 mb-2">Ошибки:</h4>
                        <ul className="list-disc list-inside space-y-1 text-yellow-800">
                          {selectedSubmission.aiFeedback.errors.map((error, idx) => (
                            <li key={idx}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedSubmission.aiFeedback.recommendations && selectedSubmission.aiFeedback.recommendations.length > 0 && (
                      <div className="mt-4 bg-blue-50 p-4 rounded">
                        <h4 className="font-semibold text-blue-900 mb-2">Рекомендации:</h4>
                        <ul className="list-disc list-inside space-y-1 text-blue-800">
                          {selectedSubmission.aiFeedback.recommendations.map((rec, idx) => (
                            <li key={idx}>{rec}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedSubmission.aiFeedback.conclusion && (
                      <div className="mt-4 bg-gray-50 p-4 rounded">
                        <h4 className="font-semibold text-gray-900 mb-2">Заключение:</h4>
                        <p className="text-gray-800">{selectedSubmission.aiFeedback.conclusion}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center text-gray-600">
                Выберите работу для просмотра
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
