# ⚡ Быстрый справочник команд

## 🚀 Основные команды

### Установка и запуск
```bash
# Установка зависимостей
npm install

# Запуск dev сервера (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build локально
npm run preview
```

### TypeScript и проверка ошибок
```bash
# Полная TypeScript проверка (как в build)
npm run build

# Только тип проверка без сборки
tsc --noEmit
```

## 📁 Структура проекта

```
src/
├── App.tsx                      # Главный файл с маршрутами
├── main.tsx                     # Точка входа
├── index.css                    # Глобальные стили
├── components/
│   └── ProtectedRoute.tsx      # Защита маршрутов
├── context/
│   └── AuthContext.tsx         # Аутентификация
├── pages/
│   ├── Login.tsx               # Страница входа
│   ├── teacher/                # Модуль учителя
│   └── student/                # Модуль студента
└── services/
    ├── firebase.ts             # Firebase конфиг
    └── gemini.ts               # Gemini API
```

## 🎨 Разработка

### Создание нового компонента

```typescript
// src/pages/NewPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const NewPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="container mx-auto p-4">
      {/* Ваш контент */}
    </div>
  );
};
```

### Добавление маршрута в App.tsx

```typescript
<Route
  path="/new-page"
  element={
    <ProtectedRoute requiredRole="teacher">
      <NewPage />
    </ProtectedRoute>
  }
/>
```

## 🔐 Аутентификация

### Использование useAuth() hook

```typescript
import { useAuth } from '../context/AuthContext';

export const MyComponent = () => {
  const { user, role, loading, login, register, logout } = useAuth();

  if (loading) return <div>Загрузка...</div>;
  
  return (
    <div>
      <p>User: {user?.displayName}</p>
      <p>Role: {role}</p>
    </div>
  );
};
```

## 💾 Firestore операции

### Создание документа
```typescript
import { collection, addDoc } from 'firebase/firestore';
import { firestore } from '../services/firebase';

const create = async () => {
  await addDoc(collection(firestore, 'tasks'), {
    title: 'Task',
    description: 'Description',
    // ... другие поля
  });
};
```

### Получение документов (Real-time)
```typescript
import { collection, query, onSnapshot } from 'firebase/firestore';

const subscribe = () => {
  const q = query(collection(firestore, 'tasks'));
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const docs = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log(docs);
  });
  
  return unsubscribe; // Для отписки
};
```

### Обновление документа
```typescript
import { doc, updateDoc } from 'firebase/firestore';

await updateDoc(doc(firestore, 'tasks', 'docId'), {
  title: 'New Title'
});
```

## 🤖 Google Gemini API

### Генерация вопросов
```typescript
import { generateAIQuestions } from '../services/gemini';

const getQuestions = async (taskDesc: string, text: string) => {
  const questions = await generateAIQuestions(taskDesc, text);
  return questions;
  // [{id: 1, question: "..."}, ...]
};
```

### Оценка работы
```typescript
import { gradeAssignment } from '../services/gemini';

const grade = async (taskDesc: string, text: string, answers: string[]) => {
  const feedback = await gradeAssignment(taskDesc, text, answers);
  return feedback;
  // {grade: {...}, errors: [...], recommendations: [...], conclusion: "..."}
};
```

## 🎨 Tailwind CSS примеры

### Часто используемые классы

```html
<!-- Контейнер -->
<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

<!-- Сетка (Grid) -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

<!-- Флекс -->
<div class="flex justify-between items-center gap-4">

<!-- Кнопка -->
<button class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:bg-gray-400">
  Button
</button>

<!-- Формы -->
<input class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
<textarea class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" rows="6"></textarea>

<!-- Карточка -->
<div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">

<!-- Текст -->
<h1 class="text-3xl font-bold text-gray-800">Title</h1>
<p class="text-gray-600 mt-2">Description</p>

<!-- Цвета -->
<!-- bg-red-500, bg-blue-500, bg-green-500, bg-yellow-500, etc. -->
```

## 🔍 Отладка

### В браузере (F12)

```javascript
// Console
console.log(import.meta.env); // Все переменные окружения

// Проверка Firebase
import { auth, firestore, storage } from './services/firebase';
console.log({auth, firestore, storage});

// Проверка пользователя
const user = auth.currentUser;
console.log(user);
```

### В VS Code

```bash
# Перезагрузка dev сервера
Ctrl+C
npm run dev

# Очистка node_modules и переустановка
rm -rf node_modules
npm install

# Проверка ошибок
npm run build
```

## 📦 Установка дополнительных пакетов

```bash
# Установить в dependencies
npm install package-name

# Установить в devDependencies
npm install -D package-name

# Удалить пакет
npm uninstall package-name
```

## 🌐 Переменные окружения (.env.local)

```env
# Firebase
VITE_FIREBASE_API_KEY=abc123...
VITE_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-id
VITE_FIREBASE_STORAGE_BUCKET=project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123...

# Google Gemini
VITE_GEMINI_API_KEY=AIzaSyD...
```

## 🔄 Git команды

```bash
# Инициализация Git
git init

# Добавить файлы
git add .

# Коммит
git commit -m "Initial commit"

# Добавить удалённый репозиторий
git remote add origin https://github.com/user/repo.git

# Отправить на сервер
git push -u origin main

# Игнорировать .env.local
echo ".env.local" >> .gitignore
```

## 🚀 Развёртывание

### На Vercel
```bash
npm i -g vercel
vercel
```

### На Netlify
1. Подключите GitHub репозиторий
2. Установите переменные окружения в Netlify UI
3. Автоматическое развёртывание при push

## 🐛 Решение проблем

```bash
# Если что-то не работает, попробуйте:

# 1. Очистить кэш браузера
# F12 → Application → Clear Storage

# 2. Перезагрузить dev сервер
Ctrl+C
npm run dev

# 3. Переустановить зависимости
rm -rf node_modules package-lock.json
npm install

# 4. Проверить ошибки TypeScript
npm run build

# 5. Посмотреть логи браузера
# F12 → Console
```

## 📊 Полезные ссылки в коде

```typescript
// Импорты для компонентов страниц
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { firestore, storage } from '../services/firebase';
import { generateAIQuestions, gradeAssignment } from '../services/gemini';

// Типы
type UserRole = 'teacher' | 'student';

// Хуки
const navigate = useNavigate();
const { user, role, loading } = useAuth();
```

## ✅ Быстрая проверка работоспособности

```bash
# 1. Установка
npm install

# 2. Запуск
npm run dev

# 3. Проверка в браузере
# Откройте http://localhost:5173
# Должна загрузиться страница входа

# 4. Проверка сборки
npm run build
# Должна создаться папка dist/ без ошибок

# 5. Проверка типов
npm run build
# Не должно быть TypeScript ошибок
```

## 🎯 Чек-лист для начала разработки

- [ ] `npm install` - зависимости установлены
- [ ] `.env.local` создан и заполнен
- [ ] `npm run dev` - работает
- [ ] Браузер открыт на http://localhost:5173
- [ ] Страница входа видна
- [ ] Консоль браузера открыта (F12)
- [ ] Читали QUICKSTART.md
- [ ] Готовы начать разработку!

---

**Сохраните этот файл как закладку!** 📌

Это ваш быстрый справочник для всех необходимых команд и операций.
