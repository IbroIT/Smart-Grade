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
  isActive: boolean;
}

export const StudentTasks: React.FC = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(firestore, 'tasks'),
      where('isActive', '==', true)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      } as Task));
      setTasks(tasksData.sort((a, b) =>
        new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      ));
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isOverdue = (deadline: string) => {
    return new Date(deadline) < new Date();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">Мои задания</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">{user?.displayName}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Выход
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
            <p className="text-lg">Нет активных заданий</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => {
              const overdue = isOverdue(task.deadline);
              return (
                <div
                  key={task.id}
                  className={`bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer ${
                    overdue ? 'border-l-4 border-red-500' : ''
                  }`}
                  onClick={() => navigate(`/student/task/${task.id}`)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold text-gray-800">{task.title}</h2>
                      <p className="text-gray-600 mt-2">{task.description.substring(0, 200)}...</p>
                      <div className="flex items-center gap-2 mt-4">
                        <span className="text-sm text-gray-500">
                          📅 Дедлайн: {new Date(task.deadline).toLocaleDateString('ru-RU', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                        {overdue && (
                          <span className="text-sm font-semibold text-red-600">⚠️ Истекло</span>
                        )}
                      </div>
                    </div>
                    <div className="ml-4">
                      <button
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/student/task/${task.id}`);
                        }}
                      >
                        Открыть →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
