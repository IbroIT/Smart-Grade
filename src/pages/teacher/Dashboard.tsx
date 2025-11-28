import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const TeacherDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">Платформа для проверки заданий</h1>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => navigate('/teacher/tasks')}
            className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition"
          >
            <div className="text-3xl mb-2">📋</div>
            <h2 className="text-xl font-semibold text-gray-800">Мои задания</h2>
            <p className="text-gray-600 mt-2">Просмотр и управление заданиями</p>
          </button>

          <button
            onClick={() => navigate('/teacher/tasks/create')}
            className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition"
          >
            <div className="text-3xl mb-2">✏️</div>
            <h2 className="text-xl font-semibold text-gray-800">Создать задание</h2>
            <p className="text-gray-600 mt-2">Добавить новое задание</p>
          </button>

          <button
            onClick={() => navigate('/teacher/submissions')}
            className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition"
          >
            <div className="text-3xl mb-2">📝</div>
            <h2 className="text-xl font-semibold text-gray-800">Проверка работ</h2>
            <p className="text-gray-600 mt-2">Просмотр сданных работ студентов</p>
          </button>
        </div>
      </div>
    </div>
  );
};
