import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Платформа проверки заданий</h1>
          <p className="text-xl text-gray-600">Выберите вашу роль для входа</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Teacher Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105">
            <div className="text-5xl mb-4">👨‍🏫</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Для учителей</h2>
            <p className="text-gray-600 mb-6">
              Войдите в систему, чтобы создавать задания, просматривать ответы студентов и оценивать их с помощью AI.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition"
            >
              Вход учителя
            </button>
          </div>

          {/* Student Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition transform hover:scale-105">
            <div className="text-5xl mb-4">👨‍🎓</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Для студентов</h2>
            <p className="text-gray-600 mb-6">
              Отправляйте ответы на задания без регистрации. Просто заполните форму и отправьте ваш ответ.
            </p>
            <button
              onClick={() => navigate('/student/tasks-anonymous')}
              className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition"
            >
              Отправить ответ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
