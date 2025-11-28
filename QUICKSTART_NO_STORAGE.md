# 🚀 Быстрый старт без файлов (v2.1)

## За 5 минут до работающей системы

### Шаг 1: Подготовить Firebase (2 минуты)

1. Откройте https://console.firebase.google.com
2. Создайте **новый проект**
3. Включите сервисы:
   - ✅ **Authentication** → Email/Password
   - ✅ **Firestore Database** → Test mode

### Шаг 2: Скопировать конфиг (1 минута)

1. Firebase Console → Project Settings
2. Скопируйте Web Config
3. Создайте файл `.env.local`:

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-id
VITE_FIREBASE_STORAGE_BUCKET=project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_GEMINI_API_KEY=AIza...
```

### Шаг 3: Запустить (1 минута)

```bash
npm install
npm run dev
```

Откройте http://localhost:5174

### Шаг 4: Создать учителя (1 минута)

1. Firebase Console → Authentication
2. Добавить пользователя:
   - Email: `teacher@example.com`
   - Password: `password123`

3. Firestore → Создать коллекцию `users`
4. Документ с ID = **UID учителя**:
   ```
   role: "teacher"
   email: "teacher@example.com"
   name: "Иван Учитель"
   ```

### Готово! 🎉

**Учитель входит:**
- `/login` → `teacher@example.com` / `password123`

**Студент отправляет:**
- `/student/tasks-anonymous` → выбрать задание → заполнить форму → отправить

---

## Что НЕ требуется

❌ Cloud Storage
❌ Storage Rules
❌ Загрузка файлов
❌ Регистрация студентов

---

## Если что-то не работает

| Проблема | Решение |
|---------|---------|
| "No API key" | Проверить `.env.local` и перезагрузить (Ctrl+Shift+R) |
| "Permission denied" | Добавить Firestore Rules из `firestore.rules` |
| Gemini не работает | Проверить API ключ на https://ai.google.dev/ |
| Нет учителя | Создать в Firebase Authentication + документ в Firestore |

---

**Вопросы?** Смотрите полную документацию в [README.md](README.md)
