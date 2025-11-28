import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { firestore } from '../../services/firebase';
import { doc, getDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { generateAIQuestions } from '../../services/gemini';

interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
}

export const AnonymousSubmit: React.FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [fullName, setFullName] = useState('');
  const [group, setGroup] = useState('');
  const [course, setCourse] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [taskLoading, setTaskLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      if (!taskId) {
        setError('Задание не найдено');
        setTaskLoading(false);
        return;
      }

      try {
        const taskDoc = await getDoc(doc(firestore, 'tasks', taskId));
        if (taskDoc.exists()) {
          const data = taskDoc.data();
          setTask({
            id: taskDoc.id,
            title: data.title,
            description: data.description,
            deadline: data.deadline,
          });
        } else {
          setError('Задание не найдено');
        }
      } catch (err: any) {
        setError('Ошибка загрузки задания: ' + err.message);
      } finally {
        setTaskLoading(false);
      }
    };

    fetchTask();
  }, [taskId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!fullName.trim() || !group.trim() || !course.trim()) {
      setError('Пожалуйста, заполните все поля с информацией студента');
      setLoading(false);
      return;
    }

    if (!answer.trim()) {
      setError('Пожалуйста, напишите ответ');
      setLoading(false);
      return;
    }

    try {
      // Step 1: Add submission to Firestore
      const submissionRef = await addDoc(collection(firestore, 'submissions'), {
        taskId,
        studentName: fullName,
        group,
        course,
        answer: answer.trim(),
        submittedAt: serverTimestamp(),
        graded: false,
        score: 0,
        feedback: '',
        isAnonymous: true,
      });

      // Step 2: Generate AI questions from the answer
      const questions = await generateAIQuestions(task?.description || 'Задание', answer.trim());

      // Step 3: Navigate to answer questions page with submission ID and questions
      navigate(`/student/questions/${submissionRef.id}`, {
        state: { aiQuestions: questions, submissionId: submissionRef.id, studentAnswer: answer.trim() }
      });
    } catch (err: any) {
      setError('Ошибка отправки задания: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (taskLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-indigo-600 mb-4">Загрузка...</div>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Ошибка</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => navigate('/student/tasks')}
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700"
          >
            Назад к заданиям
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{task.title}</h1>
        <p className="text-gray-600 mb-6">{task.description}</p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Дедлайн:</span> {new Date(task.deadline).toLocaleDateString('ru-RU')}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ваше ФИО *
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Группа *
            </label>
            <input
              type="text"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="ИВТ-21"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Курс *
            </label>
            <input
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ответ *
            </label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              rows={6}
              placeholder="Напишите ваш ответ здесь..."
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition"
            >
              {loading ? 'Отправка...' : 'Отправить ответ'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/student/tasks')}
              className="flex-1 bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-400 transition"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
