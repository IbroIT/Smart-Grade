# Платформа для сдачи и проверки заданий с автоматической оценкой через ИИ

Онлайн-платформа, которая позволяет учителям создавать задания, получать работы от студентов и использовать ИИ (Hugging Face Falcon) для автоматической проверки и оценки.

## Технологии

- **React 18** + **Vite** - фронтенд
- **TypeScript** - типизация
- **Tailwind CSS** - стили
- **React Router** - маршруты
- **Firebase** - Firestore, Auth
- **Hugging Face Falcon 7B** - ИИ-проверка

## Предварительные требования

- Node.js 16+
- npm или yarn
- Firebase проект
- Hugging Face API ключ

## Установка

1. Убедитесь, что зависимости установлены:

```bash
npm install
```

2. Создайте файл `.env.local` в корне проекта и добавьте Firebase конфигурацию:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_HUGGINGFACE_API_KEY=your_huggingface_api_key
```

## Запуск

Для разработки:

```bash
npm run dev
```

Для продакшена:

```bash
npm run build
npm run preview
```

## Структура проекта

```
src/
├── components/          # Переиспользуемые компоненты
│   └── ProtectedRoute.tsx
├── context/             # React контексты
│   └── AuthContext.tsx
├── pages/               # Страницы приложения
│   ├── Home.tsx                           # Выбор: учитель или студент
│   ├── Login.tsx                          # Вход учителя
│   ├── teacher/
│   │   ├── Dashboard.tsx
│   │   ├── CreateTask.tsx
│   │   ├── TasksList.tsx
│   │   └── SubmissionsList.tsx
│   └── student/
│       ├── TasksList.tsx                  # Для авторизованных студентов
│       ├── SubmitTask.tsx
│       ├── AnswerQuestions.tsx
│       ├── ResultPage.tsx
│       ├── AnonymousTasksList.tsx         # ✨ Новое: список для анонимных
│       ├── AnonymousSubmit.tsx            # ✨ Новое: отправка без регистрации
│       └── SubmissionSuccess.tsx          # ✨ Новое: подтверждение отправки
├── services/            # API и внешние сервисы
│   ├── firebase.ts
│   └── gemini.ts
├── App.tsx              # Главное приложение с маршрутами
├── main.tsx             # Точка входа
└── index.css            # Глобальные стили
```

## Функциональность

### Учитель

- Вход по email и пароль
- Создание новых заданий (название, описание, дедлайн)
- Просмотр списка всех заданий
- Просмотр всех сданных работ студентов (включая анонимные)
- Просмотр оценок и отчётов ИИ
- Закрытие заданий (отключение приёма новых работ)

### Студент (Анонимный) ✨ **НОВОЕ**

- **БЕЗ регистрации** - только заполнить форму
- Просмотр активных заданий
- Сдача работы (текст или файл)
- Заполнение ФИО, группы, курса (не требует аккаунта)
- Отправка отпускается к учителю на проверку
- Учитель может оценить используя ИИ

### Студент (Авторизованный) - опционально

- Регистрация и вход (для будущего использования)
- Все возможности анонимного студента
- Возможность просмотра своих оценок

## Процесс работы ИИ

1. **Генерация вопросов**: Falcon генерирует 3 критических вопроса по содержанию работы
2. **Анализ ответов**: ИИ анализирует ответы студента
3. **Оценка**: Формируется оценка по критериям:
   - Содержание (15 баллов)
   - Структура (10 баллов)
   - Грамматика (5 баллов)
4. **Отчёт**: ИИ формирует отчёт с ошибками, рекомендациями и заключением

## Маршруты

### Общие
- `/` - главная страница (выбор: учитель или студент)

### Учитель
- `/login` - вход учителя (email + пароль)
- `/teacher` - панель учителя
- `/teacher/tasks` - список заданий учителя
- `/teacher/tasks/create` - создание нового задания
- `/teacher/submissions` - список ответов студентов

### Студент (Анонимный) ✨ **НОВОЕ**
- `/student/tasks-anonymous` - список доступных заданий (БЕЗ аутентификации)
- `/student/submit/:taskId` - форма отправки ответа (БЕЗ аутентификации)
- `/student/submission-success` - подтверждение отправки

### Студент (Авторизованный) - опционально
- `/student/tasks` - список заданий
- `/student/task/:id` - сдача задания
- `/student/questions/:submissionId` - ответ на вопросы
- `/student/result/:submissionId` - результаты оценки

## База данных Firestore

### collections/tasks
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "deadline": "timestamp",
  "createdBy": "string (uid)",
  "createdAt": "timestamp",
  "isActive": "boolean"
}
```

### collections/submissions
```json
{
  "id": "string",
  "taskId": "string",
  "student": {
    "fullName": "string",
    "group": "string",
    "course": "string"
  },
  "text": "string",
  "fileUrl": "string",
  "aiQuestions": [{
    "id": "number",
    "question": "string"
  }],
  "answersToQuestions": ["string"],
  "aiFeedback": {
    "grade": { ... },
    "errors": ["string"],
    "recommendations": ["string"],
    "conclusion": "string"
  },
  "submittedAt": "timestamp"
}
```

## Безопасность

- Использует Firebase Authentication для входа
- Защищённые маршруты по ролям (teacher/student)
- Firestore Security Rules (нужно настроить)
- Все API ключи в переменных окружения

## Примечания

- Word файлы загружаются в Firebase Storage
- Gemini API вызывается с фронтенда (frontend-only)
- Все уведомления сохраняются в Firestore
- Поддержка мобильных устройств через Tailwind

## Лицензия

MIT

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
