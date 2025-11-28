# 🎓 Платформа для сдачи и проверки заданий с ИИ

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-18+-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6+-blue)
![Firebase](https://img.shields.io/badge/Firebase-10+-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## 📖 Описание

Полнофункциональная веб-платформа для управления образовательным процессом, которая позволяет:

- **Учителям** ✍️ создавать задания и просматривать работы студентов
- **Студентам** 📝 сдавать работы **БЕЗ РЕГИСТРАЦИИ** ✨
- **ИИ** 🤖 проверять работы, генерировать вопросы и формировать отчёты

Всё работает на бесплатных сервисах Firebase и Google Gemini API!

## 🚀 Быстрый старт

### Требования
- Node.js 16+
- npm или yarn
- Аккаунт Firebase
- Google Gemini API ключ

### Установка (3 минуты)

```bash
# 1. Клонируйте или загрузите проект
cd "СРС проект"

# 2. Установите зависимости
npm install

# 3. Создайте .env.local с Firebase конфигурацией
# (см. инструкции ниже)

# 4. Запустите dev сервер
npm run dev
```

Откройте http://localhost:5173 в браузере! 🎉

## ✨ Что изменилось? (Новое в версии 2.0)

**Студенты больше НЕ НУЖНЫ регистрироваться!**

- ✅ Главная страница с выбором: Учитель или Студент
- ✅ Студенты просто заполняют форму и отправляют ответ
- ✅ Никакой регистрации, логинов и паролей для студентов
- ✅ Анонимные отправки сохраняются в Firestore
- ✅ Учитель может оценить любую отправку через ИИ

### Как это работает?

```
Главная (/) 
  → Студент выбирает "Отправить ответ"
    → Видит список доступных заданий
      → Выбирает задание
        → Заполняет форму (ФИО, группа, курс, ответ)
          → Отправляет одной кнопкой
            → ✓ Успешно!
```

## 📋 Инструкции по настройке Firebase

### Шаг 1: Создайте Firebase проект
1. Перейдите на https://console.firebase.google.com
2. Нажмите "Create Project"
3. Введите название: "Assignment Platform"
4. Отключите Google Analytics

### Шаг 2: Добавьте веб-приложение
1. Нажмите на `</>`
2. Введите название приложения
3. Скопируйте конфигурацию

### Шаг 3: Включите Authentication
1. Перейдите в Authentication
2. Выберите Email/Password
3. Включите этот метод

### Шаг 4: Создайте Firestore Database
1. Перейдите в Firestore Database
2. Создайте базу данных в test mode
3. Выберите регион (europe-west1)

### Шаг 5: Включите Storage
1. Перейдите в Storage
2. Создайте bucket
3. Используйте регион по умолчанию

### Шаг 6: Получите Gemini API ключ
1. Перейдите на https://aistudio.google.com/app/apikey
2. Нажмите "Create API Key"
3. Скопируйте ключ

### Шаг 7: Создайте .env.local
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GEMINI_API_KEY=your_gemini_key
```

**Более подробные инструкции:** см. [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

## 👥 Использование

### Для учителя 👨‍🏫

1. **Регистрация**
   - Нажмите "Регистрация"
   - Выберите роль "Преподаватель"
   - Заполните данные

2. **Создание задания**
   - Перейдите в "Создать задание"
   - Введите название, описание и дедлайн
   - Сохраните

3. **Просмотр работ**
   - Перейдите в "Проверка работ"
   - Выберите работу студента
   - Видите оценку и отчёт ИИ

### Для студента 👨‍🎓

1. **Регистрация**
   - Нажмите "Регистрация"
   - Выберите роль "Студент"
   - Заполните данные

2. **Сдача задания**
   - Выберите задание из списка
   - Введите текст ответа или загрузите Word
   - Заполните ФИО, группу, курс
   - Нажмите "Отправить на проверку"

3. **Получение оценки**
   - Ответьте на 3 вопроса ИИ
   - Получите автоматическую оценку
   - Видите подробный отчёт с ошибками и рекомендациями

## 🎯 Функциональность

### ✅ Готовые функции

- [x] Аутентификация и авторизация (Firebase Auth)
- [x] Создание и управление заданиями
- [x] Сдача работ (текст и файлы)
- [x] Хранение файлов (Firebase Storage)
- [x] ИИ-генерация вопросов (Google Gemini)
- [x] ИИ-проверка и оценка работ
- [x] Отчёты и рекомендации
- [x] Real-time обновления (Firestore)
- [x] Адаптивный дизайн (Tailwind CSS)

### 🔄 Процесс работы

```
Учитель создаёт задание
         ↓
   Студент видит задание
         ↓
  Студент сдаёт работу
         ↓
   ИИ генерирует вопросы
         ↓
  Студент отвечает на вопросы
         ↓
    ИИ оценивает работу
         ↓
  Студент видит результат
         ↓
 Учитель видит оценку в консоли
```

## 📁 Структура проекта

```
src/
├── App.tsx                 # Маршруты
├── main.tsx               # Точка входа
├── index.css              # Tailwind стили
├── components/
│   └── ProtectedRoute.tsx # Защита маршрутов
├── context/
│   └── AuthContext.tsx    # Аутентификация
├── pages/
│   ├── Login.tsx          # Вход/регистрация
│   ├── teacher/
│   │   ├── Dashboard.tsx
│   │   ├── CreateTask.tsx
│   │   ├── TasksList.tsx
│   │   └── SubmissionsList.tsx
│   └── student/
│       ├── TasksList.tsx
│       ├── SubmitTask.tsx
│       ├── AnswerQuestions.tsx
│       └── ResultPage.tsx
└── services/
    ├── firebase.ts        # Firebase config
    └── gemini.ts          # Gemini API
```

## 🔒 Безопасность

- ✅ Firebase Authentication
- ✅ Firestore Security Rules
- ✅ CORS protection
- ✅ Role-based access control
- ✅ Переменные окружения для секретов

**Важно:** Никогда не коммитьте `.env.local` в Git!

## 🛠️ Разработка

```bash
# Dev сервер
npm run dev

# Сборка
npm run build

# Preview production build
npm run preview

# TypeScript проверка
npm run build
```

## 📚 Документация

- [README.md](./README.md) - Основная информация
- [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) - Настройка Firebase (подробно)
- [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) - Гайд для разработчиков
- [API_EXAMPLES.md](./API_EXAMPLES.md) - Примеры API и кода
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Полная сводка проекта
- [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) - Контрольный список

## 🌐 Развёртывание

### На Vercel (рекомендуется)
```bash
npm i -g vercel
vercel
```

### На Netlify
1. Коммитьте в Git
2. Подключите репозиторий на netlify.com
3. Установите переменные окружения в Netlify settings
4. Автоматическое развёртывание

### На собственный сервер
```bash
npm run build
# Загрузите содержимое папки dist на сервер
```

## 🐛 Решение проблем

### Firebase не работает
- Проверьте `.env.local` существует
- Убедитесь все значения заполнены правильно
- Перезагрузите страницу в браузере

### Gemini не работает
- Проверьте что ключ скопирован правильно
- Убедитесь что у вас есть баланс
- Проверьте консоль браузера на ошибки

### Tailwind стили не применяются
- Перезагрузите dev сервер
- Очистите кэш браузера (Ctrl+Shift+Del)

**Подробнее:** см. [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)

## 💡 Примеры использования

### Пример: Создание задания
```typescript
await addDoc(collection(firestore, 'tasks'), {
  title: 'Анализ текста',
  description: 'Проанализируйте...',
  deadline: new Date('2024-12-31').toISOString(),
  createdBy: user.uid,
  isActive: true
});
```

### Пример: Получение вопросов ИИ
```typescript
const questions = await generateAIQuestions(
  taskDescription,
  studentText
);
```

**Больше примеров:** см. [API_EXAMPLES.md](./API_EXAMPLES.md)

## 🎨 UI/UX

- **Минималистичный дизайн** с Tailwind CSS
- **Адаптивный** на всех устройствах
- **Интуитивный** интерфейс
- **Быстрая** загрузка
- **Dark mode ready** (можно добавить)

## 📊 Производительность

- **Build size:** ~652KB
- **Gzipped:** ~201KB
- **Load time:** < 3 сек
- **TTI:** < 5 сек

## 🤝 Контрибьют

Вы можете улучшить проект:

1. Форкните репозиторий
2. Создайте ветку (`git checkout -b feature/amazing-feature`)
3. Коммитьте изменения (`git commit -m 'Add amazing feature'`)
4. Пушьте в ветку (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

## 📝 Лицензия

Проект распространяется под лицензией MIT. Смотрите [LICENSE](./LICENSE) для деталей.

## 📞 Поддержка

Возникли вопросы или проблемы?

1. Проверьте документацию в папке проекта
2. Посмотрите [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)
3. Проверьте консоль браузера (F12)
4. Посмотрите Firebase Console

## 🎉 Спасибо за использование!

Если проект вам понравился, поставьте ⭐ на GitHub!

---

**Приложение готово к использованию!**

Начните с: `npm run dev` 🚀

Удачи в разработке! ✨
