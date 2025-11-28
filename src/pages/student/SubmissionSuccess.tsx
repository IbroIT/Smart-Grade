import React from 'react';
import { useNavigate } from 'react-router-dom';

export const SubmissionSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <div className="text-5xl mb-4">✓</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Задание отправлено!</h1>
        <p className="text-gray-600 mb-6">
          Ваш ответ успешно принят и отправлен учителю на проверку. Спасибо за участие!
        </p>
        <button
          onClick={() => navigate('/student/tasks')}
          className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
        >
          Назад к заданиям
        </button>
      </div>
    </div>
  );
};
