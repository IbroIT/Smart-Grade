# 📋 Полный список компонентов и файлов проекта

## 📂 Структура папок и файлов

### Root Level (Конфигурационные файлы)
```
├── .env.local                    # Переменные окружения (НЕ коммитить!)
├── .gitignore                    # Git ignore правила
├── vite.config.ts               # Vite конфигурация
├── tsconfig.json                # TypeScript главная конфигурация
├── tsconfig.app.json            # TypeScript app конфигурация
├── tsconfig.node.json           # TypeScript node конфигурация
├── postcss.config.js            # PostCSS конфигурация
├── tailwind.config.js           # Tailwind CSS конфигурация
├── package.json                 # Зависимости и scripts
├── package-lock.json            # Lock file для npm
└── eslint.config.js             # ESLint конфигурация
```

### 📄 Документация
```
├── README.md                    # Основной README (установка, использование)
├── QUICKSTART.md                # Быстрый старт (рекомендуется читать первым)
├── FIREBASE_SETUP.md            # Пошаговая настройка Firebase
├── DEVELOPER_GUIDE.md           # Гайд для разработчиков
├── API_EXAMPLES.md              # Примеры кода и API
├── PROJECT_SUMMARY.md           # Полная сводка проекта
└── DEPLOYMENT_CHECKLIST.md      # Контрольный список перед запуском
```

### 🔒 Безопасность
```
├── firestore.rules              # Firestore Security Rules
└── firebase-messaging-sw.js     # Service Worker для Messaging (опционально)
```

### 📦 Общие файлы
```
├── index.html                   # HTML точка входа
├── public/
│   └── vite.svg                # Логотип Vite
└── dist/                        # Build output (создаётся при build)
```

## 📝 Исходный код (src/)

### Главные файлы
```
src/
├── main.tsx                     # Точка входа React приложения
├── App.tsx                      # Главный компонент с маршрутами
├── index.css                    # Глобальные стили Tailwind
└── App.css                      # Специфичные стили App (опционально)
```

### 🎯 Компоненты (components/)
```
src/components/
└── ProtectedRoute.tsx           # HOC для защиты маршрутов по ролям
   - Props: children, requiredRole?: 'teacher' | 'student'
   - Защищает маршруты от неавторизованных пользователей
   - Проверяет роль пользователя
```

### 🔐 Контексты (context/)
```
src/context/
└── AuthContext.tsx              # React Context для аутентификации
   - useAuth() hook
   - Управление: user, role, loading
   - Функции: register, login, logout
   - Синхронизация с Firebase Auth
```

### 📄 Страницы (pages/)

#### Общие
```
pages/
└── Login.tsx                    # Страница входа и регистрации
   - Два режима: login и register
   - Выбор роли (teacher/student)
   - Валидация формы
```

#### Учительский модуль (pages/teacher/)
```
pages/teacher/
├── Dashboard.tsx                # Главная страница учителя
│   - Навигация между разделами
│   - Быстрые ссылки на функции
│
├── CreateTask.tsx               # Создание нового задания
│   - Форма с полями: title, description, deadline
│   - Сохранение в Firestore
│   - Валидация
│
├── TasksList.tsx                # Список всех заданий учителя
│   - Real-time обновление
│   - Отсортированы по дате создания
│   - Статус активности
│
└── SubmissionsList.tsx          # Просмотр сданных работ
    - Список всех сданных работ
    - Боковая панель со списком студентов
    - Основная панель с деталями
    - Отображение оценок и отчётов ИИ
```

#### Студенческий модуль (pages/student/)
```
pages/student/
├── TasksList.tsx                # Список активных заданий для студента
│   - Отображение активных (isActive=true) заданий
│   - Информация о дедлайне
│   - Статус просрочки
│
├── SubmitTask.tsx               # Форма сдачи задания
│   - Заполнение ФИО, группы, курса
│   - Ввод текста ответа или загрузка Word файла
│   - Валидация формы
│   - Загрузка файла в Firebase Storage
│   - Генерация вопросов ИИ
│
├── AnswerQuestions.tsx          # Ответ на вопросы ИИ
│   - Отображение 3 вопросов
│   - Текстовые поля для ответов
│   - Минимум 50 символов на ответ
│   - Отправка на проверку ИИ
│
└── ResultPage.tsx               # Результаты оценки
    - Итоговая оценка (процент)
    - Детальная оценка по критериям
    - Найденные ошибки
    - Рекомендации
    - Заключение ИИ
    - Скачивание результатов
```

### 🔧 Сервисы (services/)
```
src/services/
├── firebase.ts                  # Firebase инициализация и экспорт
│   - Инициализирует: auth, firestore, storage, messaging
│   - Экспортирует все необходимые экземпляры
│   - Безопасная обработка ошибок для messaging
│
└── gemini.ts                    # Google Gemini API интеграция
    - generateAIQuestions()      # Генерирует 3 вопроса
    - gradeAssignment()          # Оценивает работу
    - callGeminiAPI()            # Базовая функция для вызова API
    - parseJSON()                # Парсинг JSON ответов
```

## 🗂️ Дополнительные папки

```
src/
├── hooks/                       # Пустая папка для пользовательских hooks
├── utils/                       # Пустая папка для утилит функций
└── assets/
    └── react.svg               # Логотип React
```

## 🔄 Маршруты приложения

```
App.tsx содержит все маршруты:

Публичные:
  /login                         # Вход и регистрация

Защищённые (Учитель):
  /teacher                       # Dashboard
  /teacher/tasks                 # Список заданий
  /teacher/tasks/create          # Создание задания
  /teacher/submissions           # Просмотр работ

Защищённые (Студент):
  /student                       # Список заданий
  /student/tasks                 # То же самое
  /student/task/:id              # Сдача задания
  /student/questions/:submissionId  # Ответ на вопросы
  /student/result/:submissionId  # Результаты
```

## 💾 Интеграция Firestore

### Collections
```
- users              # Профили пользователей
- tasks              # Задания от учителей
- submissions        # Сданные работы
- notifications      # Уведомления (опционально)
```

### Примеры документов

#### users
```json
{
  "uid": "abc123",
  "email": "teacher@example.com",
  "displayName": "John Teacher",
  "role": "teacher",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### tasks
```json
{
  "id": "task1",
  "title": "Анализ текста",
  "description": "Проанализируйте предложенный текст...",
  "deadline": "2024-12-31T23:59:00.000Z",
  "createdBy": "abc123",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "isActive": true
}
```

#### submissions
```json
{
  "id": "sub1",
  "taskId": "task1",
  "student": {
    "fullName": "Ivan Petrov",
    "group": "БПИ-21",
    "course": "2"
  },
  "text": "Основная идея текста...",
  "fileUrl": "https://storage.googleapis.com/.../file.docx",
  "aiQuestions": [
    {"id": 1, "question": "Какая основная идея?"},
    {"id": 2, "question": "Почему вы выбрали...?"},
    {"id": 3, "question": "Какие выводы?"}
  ],
  "answersToQuestions": ["Ответ 1", "Ответ 2", "Ответ 3"],
  "aiFeedback": {
    "grade": {
      "content": 12,
      "contentMax": 15,
      "structure": 8,
      "structureMax": 10,
      "grammar": 4,
      "grammarMax": 5,
      "total": 24,
      "totalMax": 30,
      "percentage": 80
    },
    "errors": ["Ошибка 1", "Ошибка 2"],
    "recommendations": ["Рекомендация 1"],
    "conclusion": "Хороший ответ, но..."
  },
  "submittedAt": "2024-01-05T10:30:00.000Z"
}
```

## 🔧 Зависимости

### Production
- `react@18.x` - UI фреймворк
- `react-dom@18.x` - React DOM
- `react-router-dom@7.x` - Маршрутизация
- `firebase@10.x` - BaaS платформа

### Development
- `typescript@5.6` - Типизация
- `vite@7.2` - Сборщик
- `@vitejs/plugin-react@4` - Vite плагин для React
- `tailwindcss@4.x` - CSS фреймворк
- `@tailwindcss/postcss@4.x` - PostCSS плагин
- `postcss@8.x` - CSS обработчик
- `autoprefixer@10.x` - Автопрефиксы

## 📊 Статистика кода

```
Файлы:
- TypeScript (.tsx/.ts): 15 файлов
- CSS: 2 файла
- Конфигурация: 8 файлов
- Документация: 7 файлов

Строк кода:
- Компоненты React: ~2000 строк
- Сервисы: ~350 строк
- Стили: ~20 строк (используется Tailwind)
- Конфигурация: ~100 строк

Размер:
- Build size: ~652KB
- Gzipped: ~201KB
```

## 🎯 Как добавить новый компонент

### 1. Создайте папку
```bash
mkdir src/pages/teacher/NewPage.tsx
```

### 2. Создайте компонент
```typescript
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const NewPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div>
      {/* Содержимое */}
    </div>
  );
};
```

### 3. Добавьте маршрут в App.tsx
```typescript
<Route
  path="/teacher/new-page"
  element={
    <ProtectedRoute requiredRole="teacher">
      <NewPage />
    </ProtectedRoute>
  }
/>
```

## 🚀 Как запустить проект

```bash
# Установка
npm install

# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## ✅ Финальный контрольный список

- [x] Все компоненты созданы
- [x] Firebase интегрирована
- [x] Маршруты настроены
- [x] Tailwind CSS подключён
- [x] Gemini API интегрирован
- [x] Документация написана
- [x] Проект компилируется
- [x] Dev сервер работает

## 🎉 Готово к использованию!

Проект полностью структурирован и готов к разработке и развёртыванию!

Начните с команды: `npm run dev`
