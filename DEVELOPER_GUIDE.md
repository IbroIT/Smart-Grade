# Developer Guide

## Быстрый старт

### 1. Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Открыть в браузере
http://localhost:5173
```

### 2. Первые тесты

1. **Регистрация учителя**:
   - Email: `teacher@example.com`
   - Password: `password123`
   - Role: Teacher
   - Name: Test Teacher

2. **Регистрация студента**:
   - Email: `student@example.com`
   - Password: `password123`
   - Role: Student
   - Name: Test Student

3. **Создание задания** (от учителя):
   - Перейдите в `/teacher`
   - Нажмите "Создать задание"
   - Заполните форму и сохраните

4. **Сдача задания** (от студента):
   - Перейдите в `/student/tasks`
   - Выберите задание
   - Введите текст ответа или загрузите файл
   - Нажмите "Отправить на проверку"

## Структура проекта

```
src/
├── App.tsx              # Маршруты и основная конфигурация
├── main.tsx             # Точка входа
├── index.css            # Глобальные стили Tailwind
│
├── context/
│   └── AuthContext.tsx  # Управление аутентификацией и ролями
│
├── components/
│   └── ProtectedRoute.tsx # HOC для защиты маршрутов
│
├── pages/
│   ├── Login.tsx        # Страница входа/регистрации
│   ├── teacher/
│   │   ├── Dashboard.tsx      # Главная учителя
│   │   ├── CreateTask.tsx     # Создание задания
│   │   ├── TasksList.tsx      # Список заданий учителя
│   │   └── SubmissionsList.tsx # Просмотр работ
│   └── student/
│       ├── TasksList.tsx      # Список заданий студента
│       ├── SubmitTask.tsx     # Сдача задания
│       ├── AnswerQuestions.tsx # Ответ на вопросы ИИ
│       └── ResultPage.tsx     # Результаты оценки
│
└── services/
    ├── firebase.ts      # Firebase инициализация
    └── gemini.ts        # Google Gemini API
```

## Ключевые компоненты

### AuthContext.tsx

Управляет:
- Регистрацией и входом пользователей
- Сохранением роли пользователя (teacher/student)
- Состоянием загрузки

```typescript
const { user, role, loading, login, register, logout } = useAuth();
```

### firebase.ts

Инициализирует:
- Firebase Authentication
- Firestore Database
- Cloud Storage
- Cloud Messaging (если доступно)

### gemini.ts

Функции для работы с ИИ:
- `generateAIQuestions()` - Генерирует 3 вопроса по тексту
- `gradeAssignment()` - Оценивает работу и формирует отчёт

## Добавление новой функции

### Пример: Добавление экспорта результатов в PDF

1. Установите зависимость:
```bash
npm install jspdf html2canvas
```

2. Создайте utility функцию в `src/utils/pdf.ts`:
```typescript
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportToPDF(elementId: string, filename: string) {
  const element = document.getElementById(elementId);
  const canvas = await html2canvas(element!);
  const pdf = new jsPDF();
  pdf.addImage(canvas.toDataURL(), 'PNG', 10, 10);
  pdf.save(filename);
}
```

3. Используйте в компоненте:
```typescript
import { exportToPDF } from '../utils/pdf';

export const ResultPage = () => {
  return (
    <>
      <div id="result-content">
        {/* Содержимое для экспорта */}
      </div>
      <button onClick={() => exportToPDF('result-content', 'result.pdf')}>
        Экспортировать в PDF
      </button>
    </>
  );
};
```

## Debugging

### Консоль браузера

1. Откройте Developer Tools (F12)
2. В "Console" видны все ошибки и логи
3. Используйте `console.log()` для отладки

### Firebase Firestore

1. Откройте Firebase Console
2. Перейдите в Firestore Database
3. Видите все коллекции и документы в реальном времени
4. Можете редактировать данные напрямую

### Network

1. В Developer Tools перейдите в "Network"
2. Видите все API запросы
3. Проверьте статус кода и response

## Тестирование

### Локальное тестирование

```bash
# Запустите dev сервер
npm run dev

# Откройте несколько браузеров одновременно
# Один логин как учитель, другой как студент
# Проверьте взаимодействие между ними
```

### Проверка сборки

```bash
# Создайте production build
npm run build

# Проверьте результаты в dist/ папке
npm run preview
```

## Обновление зависимостей

```bash
# Проверить устаревшие пакеты
npm outdated

# Обновить все пакеты
npm update

# Обновить конкретный пакет
npm install react@latest
```

## Deployment (Если нужно)

### На Vercel (рекомендуется)

```bash
# Установите Vercel CLI
npm i -g vercel

# Задеплойте
vercel
```

### На GitHub Pages

1. Создайте `.github/workflows/deploy.yml`
2. Следуйте инструкциям на https://vitejs.dev/guide/static-deploy.html

## Типичные ошибки и решения

### "Cannot find module" ошибки
- Проверьте импорты - пути должны быть правильными
- Используйте `@/` для абсолютных путей (если настроено)

### Firebase конфигурация не работает
- Проверьте `.env.local`
- Убедитесь что переменные окружения загружены: `console.log(import.meta.env)`

### Tailwind стили не применяются
- Убедитесь что класс указан правильно
- Проверьте что файл включен в `tailwind.config.js` content
- Перезагрузите сервер разработки

### TypeScript ошибки
- Проверьте типы функций и параметров
- Используйте `as` для приведения типов осторожно
- Запустите `npm run build` для проверки всех ошибок

## Полезные ресурсы

- [React Документация](https://react.dev)
- [TypeScript Документация](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Документация](https://tailwindcss.com/docs)
- [Firebase Документация](https://firebase.google.com/docs)
- [Vite Документация](https://vitejs.dev/)
- [Google Gemini API](https://ai.google.dev)
