# 🤖 Интеграция Hugging Face (вместо Gemini)

## Версия 2.2 - С использованием Falcon 7B Instruct

---

## 📝 Что изменилось?

**Была:** Google Gemini Flash 1.5
**Стала:** Hugging Face `tiiuae/falcon-7b-instruct`

### Преимущества Falcon:
✅ Open Source модель
✅ Бесплатный API (с лимитами)
✅ Быстрая обработка
✅ Хороший результат для оценки текстов
✅ Нет привязки к Google

---

## 🔧 Как подключить Hugging Face?

### Шаг 1: Создать аккаунт на Hugging Face (1 минута)

1. Откройте https://huggingface.co/
2. Нажмите **"Sign up"**
3. Зарегистрируйтесь (email / Google / GitHub)

### Шаг 2: Получить API ключ (2 минуты)

1. После регистрации откройте **Settings** (иконка профиля)
2. Перейдите в **"Access Tokens"**
3. Нажмите **"New token"**
4. Введите название: **"Assignment Platform"**
5. Выберите тип: **"read"**
6. Нажмите **"Generate token"**
7. **Скопируйте ключ** (он больше не будет показан!)

Пример ключа:
```
hf_aBcDeFgHiJkLmNoPqRsTuVwXyZ
```

### Шаг 3: Добавить в .env.local (1 минута)

Отредактируйте файл `.env.local`:

```env
# Firebase
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID

# Hugging Face (новое!)
VITE_HUGGINGFACE_API_KEY=hf_aBcDeFgHiJkLmNoPqRsTuVwXyZ
```

### Шаг 4: Перезагрузить dev сервер (1 минута)

```bash
# Остановить текущий сервер: Ctrl+C
npm run dev
```

---

## ✅ Проверка работы

### Тест 1: Система запустилась

```
✅ http://localhost:5174 загружается нормально
✅ Кнопки "Учитель" и "Студент" видны
```

### Тест 2: Учитель может войти

```
✅ Вход с правильным email/password работает
✅ Видна панель учителя
```

### Тест 3: Создание задания и оценка

```
✅ Учитель создает задание
✅ Студент отправляет ответ
✅ Falcon генерирует вопросы и оценивает ответ
```

---

## 🔍 Что происходит на бэкенде?

### Когда студент отправляет ответ:

1. **Генерация вопросов** (Falcon):
```
Prompt: "Сгенерируй 3 вопроса про..."
Response: JSON с 3 вопросами
```

2. **Студент отвечает на вопросы**

3. **Оценка** (Falcon):
```
Prompt: "Оцени работу студента..."
Response: JSON с оценкой, ошибками, рекомендациями
```

---

## ⚙️ Технические детали

### Используемая модель

| Параметр | Значение |
|----------|----------|
| Модель | `tiiuae/falcon-7b-instruct` |
| Провайдер | Hugging Face |
| Тип | Instruction-tuned LLM |
| Размер | 7 миллиардов параметров |
| Язык | Английский (также поддерживает русский) |

### API Endpoint

```
https://api-inference.huggingface.co/models/tiiuae/falcon-7b-instruct
```

### Параметры запроса

```javascript
{
  "inputs": "Your prompt here",
  "parameters": {
    "max_new_tokens": 1000,
    "temperature": 0.7
  }
}
```

---

## 🚀 Дополнительные опции

### Если хотите использовать другую модель Falcon:

Отредактируйте файл `src/services/gemini.ts`:

```typescript
// Вариант 1: Меньшая модель (быстрее)
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/tiiuae/falcon-7b';

// Вариант 2: Большая модель (точнее)
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/tiiuae/falcon-40b-instruct';

// Вариант 3: Другой LLM (например, Mistral)
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1';
```

---

## 💰 Лимиты и цены

### Бесплатный тариф Hugging Face:

- ✅ **Бесплатно** первые несколько запросов
- ✅ **API доступен** без регистрации крупной карты
- ⚠️ Может быть задержка при большом трафике
- ⚠️ Лимит: ~1000 запросов в час

### Для production:

Рассмотрите платные опции:
- Paid API (более надежно)
- Self-hosted (на своем сервере)
- Альтернативы (Together.ai, Replicate и т.д.)

---

## 🆘 Решение проблем

### ❌ Ошибка: "Invalid API key"

**Решение:**
1. Проверьте что ключ скопирован правильно
2. Убедитесь что нет лишних пробелов
3. Перезагрузите dev сервер

### ❌ Ошибка: "Model is loading" / "API Overloaded"

**Решение:**
- Hugging Face может загружать модель первый раз
- Подождите 1-2 минуты
- Попробуйте снова

### ❌ Не генерируются вопросы / оценки

**Решение:**
1. Проверьте консоль браузера (F12)
2. Посмотрите на Network tab
3. Убедитесь что Hugging Face API работает

---

## 📊 Сравнение AI моделей

| Параметр | Gemini | Falcon | Mistral |
|----------|--------|--------|---------|
| Провайдер | Google | Hugging Face | Mistral.ai |
| Бесплатно | Да (лимит) | Да (лимит) | Да (лимит) |
| Качество | Отличное | Хорошее | Хорошее |
| Скорость | Быстро | Средне | Быстро |
| Поддержка | Гугл | Community | Mistral |
| Русский | Да | Да | Да |

---

## 🔄 Переключение между моделями

Если захотите вернуться на Gemini или использовать другую модель, просто отредактируйте `src/services/gemini.ts`.

Структура функций остается той же, меняется только API endpoint и формат запроса.

---

## 📚 Полезные ссылки

- 🤗 Hugging Face: https://huggingface.co/
- 🦅 Falcon модель: https://huggingface.co/tiiuae/falcon-7b-instruct
- 📖 Hugging Face Inference API: https://huggingface.co/docs/api-inference
- 💬 Falcon документация: https://huggingface.co/blog/falcon

---

## ✅ Все готово!

Система теперь использует **Falcon 7B** вместо Gemini!

Продолжайте разработку или развертывайте в production. 🚀
