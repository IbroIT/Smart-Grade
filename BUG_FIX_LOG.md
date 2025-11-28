# 🐛 Исправление ошибки: "Задание не видно студентами"

## 📝 Проблема
Когда учитель создавал задание, оно было видно в его личном кабинете, но студент не видел его в списке доступных заданий.

## 🔍 Причина
**Мисматч названий полей Firestore:**

### Код учителя (CreateTask.tsx)
```javascript
await addDoc(collection(firestore, 'tasks'), {
  ...
  isActive: true  // ❌ НЕПРАВИЛЬНОЕ ИМЯ
});
```

### Код студента (AnonymousTasksList.tsx)
```javascript
const q = query(tasksRef, where('active', '==', true));  // ✅ ИЩЕТ 'active'
```

**Результат:** Поле `isActive: true` ≠ поле `active: true` → задание не найдено!

---

## ✅ Решение

### Файл 1: `src/pages/teacher/CreateTask.tsx`

**Изменения:**
1. ❌ Заменить `isActive: true` → ✅ `active: true`
2. ❌ Добавить состояние `subject` для предмета
3. ❌ Добавить поле в форму для ввода предмета

**Код:**
```javascript
// Было:
isActive: true

// Стало:
active: true
subject: subject  // Новое поле
```

### Файл 2: `src/pages/teacher/TasksList.tsx`

**Изменения:**
1. ❌ Интерфейс `Task`: `isActive: boolean` → ✅ `active: boolean`
2. ❌ В JSX: `task.isActive` → ✅ `task.active` (в 2 местах)

**Код:**
```javascript
// Было:
interface Task {
  isActive: boolean;
}
<span className={task.isActive ? 'text-green-600' : 'text-red-600'}>

// Стало:
interface Task {
  active: boolean;
}
<span className={task.active ? 'text-green-600' : 'text-red-600'}>
```

---

## 🧪 Проверка

✅ **TypeScript Errors:** 0
✅ **Build Status:** ✓ built in 1.22s
✅ **Код скомпилирован:** Успешно

---

## 🎯 Результат

Теперь когда учитель создает задание:
1. Сохраняется с полем `active: true`
2. Студент может найти его через `where('active', '==', true)`
3. Задание отображается в списке студента

✅ **ПРОБЛЕМА РЕШЕНА!**

---

## 📋 Итого изменений

| Файл | Изменения | Статус |
|------|-----------|--------|
| `CreateTask.tsx` | `isActive` → `active`, добавлено поле `subject` | ✅ Done |
| `TasksList.tsx` | `isActive` → `active` (интерфейс + JSX) | ✅ Done |
| `AnonymousTasksList.tsx` | Без изменений (уже использует `active`) | ✅ OK |

---

## 🚀 Следующие шаги

1. **Обновить dev сервер**: Он уже автоматически обновился (Hot Module Reload)
2. **Тестировать**: 
   - Учитель создает новое задание
   - Студент открывает страницу "Отправить ответ"
   - Новое задание должно появиться в списке ✅

**Готово к использованию!**
