import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { firestore } from '../../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  subject: string;
}

export const AnonymousTasksList: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Get all active tasks that are not yet closed
        const tasksRef = collection(firestore, 'tasks');
        const q = query(tasksRef, where('active', '==', true));
        const querySnapshot = await getDocs(q);

        const tasksData: Task[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          tasksData.push({
            id: doc.id,
            title: data.title,
            description: data.description,
            deadline: data.deadline,
            subject: data.subject || 'Без предмета',
          });
        });

        // Sort by deadline
        tasksData.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
        setTasks(tasksData);
      } catch (err: any) {
        setError('Ошибка загрузки заданий: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const isOverdue = (deadline: string) => {
    return new Date(deadline) < new Date();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-indigo-600 mb-4">Загрузка...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Доступные задания</h1>
          <p className="text-gray-600">Выберите задание для отправки ответа</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {tasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-600 text-lg">Нет доступных заданий</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {tasks.map((task) => (
              <div key={task.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{task.title}</h2>
                    <p className="text-gray-600 mb-4">{task.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">
                        {task.subject}
                      </span>
                      <span
                        className={`px-3 py-1 rounded ${
                          isOverdue(task.deadline)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {isOverdue(task.deadline)
                          ? 'Просрочено'
                          : `Дедлайн: ${new Date(task.deadline).toLocaleDateString('ru-RU')}`}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/student/submit/${task.id}`)}
                    disabled={isOverdue(task.deadline)}
                    className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition whitespace-nowrap"
                  >
                    {isOverdue(task.deadline) ? 'Просрочено' : 'Отправить'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-indigo-600 font-semibold hover:underline"
          >
            ← Назад
          </button>
        </div>
      </div>
    </div>
  );
};
