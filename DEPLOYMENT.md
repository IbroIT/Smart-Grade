# Инструкция по развертыванию (Deploy)

## ✨ Версия 2.0: С поддержкой анонимных студентов

## Быстрое развертывание (5 минут)

### Локально

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev сервер
npm run dev

# Откройте http://localhost:5174 (или 5173)
```

### На Firebase Hosting

```bash
# 1. Установить Firebase CLI
npm install -g firebase-tools

# 2. Войти в Firebase
firebase login

# 3. Инициализировать Firebase (выбрать существующий проект)
firebase init hosting

# 4. Собрать проект
npm run build

# 5. Развернуть
firebase deploy --only hosting
```

## Детальное развертывание

### Шаг 1: Подготовка Firebase

1. Создать проект на https://console.firebase.google.com
2. Включить следующие сервисы:
   - **Authentication** (Email/Password)
   - **Firestore Database** (Start in test mode)
   - **Cloud Storage** (для файлов)
   - **Hosting** (опционально, для deploy)

### Шаг 2: Скопировать конфигурацию

1. В Firebase Console → Project Settings → General
2. Скопировать веб-конфиг:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "project.firebaseapp.com",
  projectId: "project-id",
  storageBucket: "project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### Шаг 3: Создать файл `.env.local`

Скопировать конфиг в `.env.local`:

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-id
VITE_FIREBASE_STORAGE_BUCKET=project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### Шаг 4: Добавить Firestore Rules

1. Firebase Console → Firestore Database → Rules
2. Заменить текущие правила на содержимое `firestore.rules`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // ... (скопировать из firestore.rules)
  }
}
```

### Шаг 5: Создать тестового учителя

1. Firebase Console → Authentication → Add User
   - Email: `teacher@example.com`
   - Password: `password123`

2. Firestore Database → Collections → Create "users"
   - Document ID: `(UID учителя из Auth)`
   - Добавить поля:
     ```
     role: "teacher"
     email: "teacher@example.com"
     name: "Иван Учитель"
     createdAt: (current timestamp)
     ```

### Шаг 6: Запустить локально

```bash
npm install
npm run dev
```

## Развертывание на хостинг

### Вариант 1: Firebase Hosting (рекомендуется)

```bash
# Установить CLI
npm install -g firebase-tools

# Войти
firebase login

# Инициализировать (выбрать существующий проект)
firebase init hosting

# Собрать
npm run build

# Развернуть
firebase deploy --only hosting

# Получить URL
firebase open hosting:site
```

### Вариант 2: Vercel

```bash
# Установить Vercel CLI
npm install -g vercel

# Развернуть
vercel --prod

# Добавить переменные окружения в Vercel Dashboard
```

### Вариант 3: Netlify

```bash
# Установить Netlify CLI
npm install -g netlify-cli

# Развернуть
netlify deploy --prod --dir=dist

# Добавить переменные окружения в Netlify Dashboard
```

## Тестирование после развертывания

### 1. Проверить главную страницу
```
http://yoursite.com/
→ Должна быть видна страница с выбором "Учитель" / "Студент"
```

### 2. Проверить вход учителя
```
http://yoursite.com/login
→ Email: teacher@example.com
→ Password: password123
→ Должна загрузиться панель учителя
```

### 3. Проверить отправку студента
```
http://yoursite.com/student/tasks-anonymous
→ Должен быть видна список заданий
→ Выбрать задание
→ Заполнить форму и отправить
→ Должно быть подтверждение
```

## Переменные окружения

| Переменная | Описание | Пример |
|------------|---------|--------|
| `VITE_FIREBASE_API_KEY` | Firebase API ключ | `AIza...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth домен | `project.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | ID проекта Firebase | `my-project` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | `my-project.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging ID | `123456789` |
| `VITE_FIREBASE_APP_ID` | Firebase app ID | `1:123456789:web:abc` |
| `VITE_GEMINI_API_KEY` | Google Gemini API ключ | `AIza...` |

## Мониторинг

### Firestore

- Console → Firestore Database
- Смотреть коллекции: `tasks`, `submissions`, `users`
- Проверить размер базы данных

### Firebase Analytics

- Console → Analytics
- Смотреть активность пользователей

### Firebase Hosting

- Console → Hosting
- Смотреть трафик и производительность

## Масштабирование

### Оптимизация при большом количестве заданий

Добавить индексы в Firestore:
```
- tasks: индекс по (active, createdAt desc)
- submissions: индекс по (taskId, submittedAt desc)
```

### Оптимизация при большом количестве студентов

- Включить кеширование в Firestore
- Использовать pagination в списке заданий
- Добавить Cloud Functions для cleanup старых данных

## Проблемы и решения

### Проблема: "No API key found"
**Решение:** Проверить `.env.local` и переменные в хостинге

### Проблема: "Permission denied" при отправке
**Решение:** Проверить Firestore Rules (должно быть `allow create: if true` для submissions)

### Проблема: Gemini API не работает
**Решение:** Проверить API ключ и квоты Google Cloud

### Проблема: Медленная загрузка
**Решение:** Использовать code splitting, включить CDN кеширование

## Резервная копия

### Экспортировать данные Firestore

```bash
# Через Firebase CLI
firebase firestore:export gs://bucket-name/backup
```

### Автоматическое резервное копирование

1. Cloud Console → Firestore → Backups
2. Создать политику резервного копирования
3. Задать расписание (ежедневно, еженедельно и т.д.)

## Масштабирование на будущее

### Рекомендации

1. **Cloud Functions** - для автоматических операций
2. **Cloud Tasks** - для очереди задач
3. **Pub/Sub** - для событийной архитектуры
4. **BigQuery** - для аналитики
5. **CDN** - для ускорения доставки статических файлов

## Документация

- [Firebase Hosting Deploy](https://firebase.google.com/docs/hosting/deploy)
- [Vercel Deployment](https://vercel.com/docs)
- [Netlify Deployment](https://docs.netlify.com/)
- [React + Vite](https://vitejs.dev/guide/)
