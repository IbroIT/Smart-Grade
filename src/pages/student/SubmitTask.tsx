import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, addDoc, collection } from 'firebase/firestore';
import { firestore } from '../../services/firebase';
import { useAuth } from '../../context/AuthContext';
import { generateAIQuestions } from '../../services/gemini';

interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
}

export const SubmitTask: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  
  const [task, setTask] = useState<Task | null>(null);
  const [fullName, setFullName] = useState('');
  const [group, setGroup] = useState('');
  const [course, setCourse] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [taskLoading, setTaskLoading] = useState(true);

  useEffect(() => {
    const loadTask = async () => {
      if (!id) return;
      try {
        const docSnap = await getDoc(doc(firestore, 'tasks', id));
        if (docSnap.exists()) {
          setTask({ id: docSnap.id, ...docSnap.data() } as Task);
        }
      } catch (err) {
        setError('Ошибка при загрузке задания');
      } finally {
        setTaskLoading(false);
      }
    };
    loadTask();
  }, [id]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!fullName || !group || !course || !text) {
        setError('Пожалуйста, заполните все поля');
        setLoading(false);
        return;
      }

      if (!task || !id || !user?.uid) {
        setError('Ошибка: задание не загружено');
        setLoading(false);
        return;
      }

      let finalText = text;

      // Generate AI questions
      let aiQuestions = [];
      try {
        aiQuestions = await generateAIQuestions(task.description, finalText);
      } catch (err) {
        console.warn('Failed to generate AI questions:', err);
        aiQuestions = [
          { id: 1, question: 'Какая главная идея вашего ответа?' },
          { id: 2, question: 'Почему вы выбрали этот подход?' },
          { id: 3, question: 'Какие выводы вы можете сделать?' }
        ];
      }

      // Save submission
      const submission = await addDoc(collection(firestore, 'submissions'), {
        taskId: id,
        student: {
          fullName,
          group,
          course
        },
        text: finalText,
        aiQuestions,
        answersToQuestions: [],
        aiFeedback: null,
        submittedAt: new Date().toISOString()
      });

      // Navigate to questions page
      navigate(`/student/questions/${submission.id}`, {
        state: { aiQuestions, submissionId: submission.id }
      });
    } catch (err: any) {
      setError(err.message || 'Ошибка при отправке задания');
    } finally {
      setLoading(false);
    }
  };

  if (taskLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Загрузка задания...</div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Задание не найдено</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/student/tasks')}
                className="text-indigo-600 hover:text-indigo-700"
              >
                ← Назад
              </button>
              <h1 className="ml-4 text-2xl font-bold text-gray-800">{task.title}</h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Описание</h3>
              <p className="text-gray-600 whitespace-pre-wrap">{task.description}</p>
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-500">
                  <strong>Дедлайн:</strong>
                </p>
                <p className="text-lg font-semibold text-gray-800">
                  {new Date(task.deadline).toLocaleDateString('ru-RU')}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Сдать задание</h2>

              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      ФИО
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Иван Иванов"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Группа
                    </label>
                    <input
                      type="text"
                      value={group}
                      onChange={(e) => setGroup(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="БПИ-21"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Курс
                    </label>
                    <input
                      type="text"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Напишите ваш ответ *
                  </label>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={8}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Напишите ваш ответ здесь..."
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition"
                  >
                    {loading ? 'Отправка...' : 'Отправить на проверку'}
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
      </div>
    </div>
  );
};
