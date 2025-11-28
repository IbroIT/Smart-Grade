import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { firestore } from '../../services/firebase';
import { useAuth } from '../../context/AuthContext';

interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  createdBy: string;
  createdAt: string;
  active: boolean;
}

export const TasksList: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(firestore, 'tasks'),
      where('createdBy', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      } as Task));
      setTasks(tasksData.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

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
              <h1 className="ml-4 text-2xl font-bold text-gray-800">Мои задания</h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => navigate('/teacher/tasks/create')}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
              >
                + Новое задание
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center text-gray-600">Загрузка...</div>
        ) : tasks.length === 0 ? (
          <div className="text-center text-gray-600 py-12">
            <p className="text-lg">У вас пока нет заданий</p>
            <button
              onClick={() => navigate('/teacher/tasks/create')}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
            >
              Создать первое задание
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
                onClick={() => navigate(`/teacher/submissions?taskId=${task.id}`)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-800">{task.title}</h2>
                    <p className="text-gray-600 mt-2">{task.description.substring(0, 150)}...</p>
                    <div className="flex gap-4 mt-4 text-sm text-gray-500">
                      <span>📅 {new Date(task.deadline).toLocaleDateString('ru-RU')}</span>
                      <span className={task.active ? 'text-green-600' : 'text-red-600'}>
                        {task.active ? '✓ Активное' : '✗ Закрыто'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
