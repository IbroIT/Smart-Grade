# Firebase Setup Guide

## 1. Создание Firebase проекта

1. Перейдите на https://console.firebase.google.com
2. Нажмите "Create a new project"
3. Введите название проекта: "Assignment Grading Platform"
4. Отключите Google Analytics (для простоты)
5. Нажмите "Create project"

## 2. Регистрация веб-приложения

1. В консоли выберите ваш проект
2. Нажмите на иконку `</>`
3. Введите название приложения: "Assignment Platform"
4. Нажмите "Register app"
5. Скопируйте конфигурацию в окне инициализации

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

6. Добавьте эти значения в файл `.env.local` в корне проекта

## 3. Включение Authentication

1. В левой панели выберите "Authentication"
2. Нажмите "Get started"
3. В "Sign-in method" выберите "Email/Password"
4. Включите "Email/Password"
5. Нажмите "Save"

## 4. Создание Firestore базы данных

1. В левой панели выберите "Firestore Database"
2. Нажмите "Create database"
3. Выберите режим: "Start in test mode" (для разработки)
4. Выберите регион: "europe-west1" (или ближайший к вам)
5. Нажмите "Create"

После создания обновите Security Rules:
- Перейдите в "Rules" tab
- Скопируйте содержимое из файла `firestore.rules` в этот проект
- Нажмите "Publish"

## 5. Получение Google Gemini API ключа

1. Перейдите на https://aistudio.google.com/app/apikey
2. Нажмите "Create API Key"
3. Скопируйте ключ
4. Добавьте его в `.env.local` как `VITE_GEMINI_API_KEY`

## 6. Установка .env.local

Создайте файл `.env.local` в корне проекта:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

## 7. (Опционально) Firebase Messaging

Если вы хотите включить push-уведомления:

1. В консоли Firebase перейдите в "Messaging"
2. Нажмите "Get started"
3. Следуйте инструкциям по настройке
4. Создайте файл `public/firebase-messaging-sw.js` для service worker

## Проверка работы

1. Запустите приложение: `npm run dev`
2. Откройте http://localhost:5173
3. Выберите "Вход учителя" или "Отправить ответ"
4. Попробуйте создать задание (для учителя) или отправить ответ (для студента)

## Решение проблем

### "Module not found" ошибки
- Убедитесь, что все зависимости установлены: `npm install`
- Перезагрузите dev сервер: Ctrl+C и `npm run dev`

### Firebase конфигурация не работает
- Проверьте, что `.env.local` существует в корне проекта
- Проверьте что вы скопировали значения правильно
- Перезагрузите страницу в браузере

### Gemini API ошибки
- Убедитесь, что ключ скопирован правильно
- Проверьте что API включен в Google Cloud Console
- Убедитесь что у вас есть баланс для использования API

## Советы по безопасности

1. **Никогда** не коммитьте `.env.local` в Git (добавьте в `.gitignore`)
2. Используйте правильные Security Rules для Firestore (см. выше)
3. Ограничивайте Gemini API ключ только для веб-приложений
4. Периодически проверяйте использование бесплатного тарифа Firebase
