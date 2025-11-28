# API Examples

## Firebase Firestore

### Создание задания

```typescript
import { collection, addDoc } from 'firebase/firestore';
import { firestore } from '../services/firebase';

const createTask = async (title: string, description: string, deadline: Date, userId: string) => {
  const docRef = await addDoc(collection(firestore, 'tasks'), {
    title,
    description,
    deadline: deadline.toISOString(),
    createdBy: userId,
    createdAt: new Date().toISOString(),
    isActive: true
  });
  return docRef.id;
};
```

### Получение всех заданий пользователя

```typescript
import { collection, query, where, onSnapshot } from 'firebase/firestore';

const getTeacherTasks = (userId: string, callback: Function) => {
  const q = query(
    collection(firestore, 'tasks'),
    where('createdBy', '==', userId)
  );

  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(tasks);
  });
};
```

### Сохранение сданной работы

```typescript
import { collection, addDoc } from 'firebase/firestore';

const submitAssignment = async (submission: {
  taskId: string;
  student: { fullName: string; group: string; course: string };
  text: string;
  fileUrl?: string;
}) => {
  const docRef = await addDoc(collection(firestore, 'submissions'), {
    ...submission,
    aiQuestions: [],
    answersToQuestions: [],
    aiFeedback: null,
    submittedAt: new Date().toISOString()
  });
  return docRef.id;
};
```

### Обновление работы с результатами ИИ

```typescript
import { doc, updateDoc } from 'firebase/firestore';

const updateSubmissionWithGrade = async (submissionId: string, feedback: any) => {
  const docRef = doc(firestore, 'submissions', submissionId);
  await updateDoc(docRef, {
    aiFeedback: feedback,
    answersToQuestions: feedback.answers
  });
};
```

## Firebase Storage

### Загрузка файла

```typescript
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../services/firebase';

const uploadFile = async (file: File, userId: string, taskId: string) => {
  const filename = `${Date.now()}-${file.name}`;
  const fileRef = ref(storage, `submissions/${userId}/${taskId}/${filename}`);
  
  await uploadBytes(fileRef, file);
  const downloadURL = await getDownloadURL(fileRef);
  
  return downloadURL;
};
```

### Загрузка и извлечение текста из Word

```typescript
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import * as mammoth from 'mammoth';

const uploadAndExtractWordText = async (file: File, userId: string, taskId: string) => {
  // Загрузить файл
  const filename = `${Date.now()}-${file.name}`;
  const fileRef = ref(storage, `submissions/${userId}/${taskId}/${filename}`);
  await uploadBytes(fileRef, file);
  const downloadURL = await getDownloadURL(fileRef);
  
  // Извлечь текст с помощью mammoth
  const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  const text = result.value;
  
  return { downloadURL, text };
};
```

## Google Gemini API

### Генерация вопросов

```typescript
import { generateAIQuestions } from '../services/gemini';

const handleGenerateQuestions = async (taskDescription: string, studentText: string) => {
  try {
    const questions = await generateAIQuestions(taskDescription, studentText);
    console.log('Generated questions:', questions);
    // questions = [
    //   { id: 1, question: "Какая основная идея?" },
    //   { id: 2, question: "Почему вы выбрали этот подход?" },
    //   { id: 3, question: "Какие выводы?" }
    // ]
  } catch (error) {
    console.error('Failed to generate questions:', error);
  }
};
```

### Оценка работы

```typescript
import { gradeAssignment } from '../services/gemini';

const handleGradeSubmission = async (
  taskDescription: string,
  studentText: string,
  studentAnswers: string[]
) => {
  try {
    const feedback = await gradeAssignment(
      taskDescription,
      studentText,
      studentAnswers
    );
    
    console.log('Feedback:', feedback);
    // feedback = {
    //   grade: {
    //     content: 12,
    //     contentMax: 15,
    //     structure: 8,
    //     structureMax: 10,
    //     grammar: 4,
    //     grammarMax: 5,
    //     total: 24,
    //     totalMax: 30,
    //     percentage: 80
    //   },
    //   errors: ["Ошибка 1", "Ошибка 2"],
    //   recommendations: ["Рекомендация 1"],
    //   conclusion: "Хороший ответ, но нужно улучшить..."
    // }
  } catch (error) {
    console.error('Failed to grade submission:', error);
  }
};
```

## React Hooks

### Использование useAuth

```typescript
import { useAuth } from '../context/AuthContext';

export const MyComponent = () => {
  const { user, role, loading, login, register, logout } = useAuth();

  if (loading) return <div>Загрузка...</div>;
  
  if (!user) return <div>Не авторизирован</div>;

  return (
    <div>
      <p>Привет, {user.displayName}</p>
      <p>Ваша роль: {role}</p>
      <button onClick={logout}>Выход</button>
    </div>
  );
};
```

### Использование useNavigate

```typescript
import { useNavigate } from 'react-router-dom';

export const MyComponent = () => {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate('/student/tasks')}>
      Перейти к заданиям
    </button>
  );
};
```

### Использование useParams и useSearchParams

```typescript
import { useParams, useSearchParams } from 'react-router-dom';

export const TaskDetail = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const [searchParams] = useSearchParams();
  const filter = searchParams.get('filter');

  return (
    <div>
      <p>ID задания: {taskId}</p>
      <p>Фильтр: {filter}</p>
    </div>
  );
};
```

## Примеры форм

### Форма регистрации

```typescript
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const RegisterForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'teacher' | 'student'>('student');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(email, password, role, name);
      // Перенаправить на нужную страницу
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Пароль"
        required
      />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Имя"
        required
      />
      <select value={role} onChange={(e) => setRole(e.target.value as any)}>
        <option value="student">Студент</option>
        <option value="teacher">Преподаватель</option>
      </select>
      <button type="submit">Зарегистрироваться</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};
```

### Форма создания задания

```typescript
import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { firestore } from '../services/firebase';
import { useAuth } from '../context/AuthContext';

export const CreateTaskForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(firestore, 'tasks'), {
        title,
        description,
        deadline: new Date(deadline).toISOString(),
        createdBy: user?.uid,
        createdAt: new Date().toISOString(),
        isActive: true
      });
      // Успех
    } catch (error) {
      console.error('Error creating task:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название"
        required
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание"
        required
      />
      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Создание...' : 'Создать'}
      </button>
    </form>
  );
};
```

## Обработка ошибок

```typescript
// Пример обработки Firebase ошибок
try {
  await login(email, password);
} catch (error: any) {
  if (error.code === 'auth/user-not-found') {
    setError('Пользователь не найден');
  } else if (error.code === 'auth/wrong-password') {
    setError('Неверный пароль');
  } else if (error.code === 'auth/invalid-email') {
    setError('Неверный email');
  } else {
    setError(error.message);
  }
}
```

## Утилиты

### Форматирование даты

```typescript
const formatDate = (date: string | Date) => {
  return new Date(date).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};
```

### Проверка просрочки

```typescript
const isOverdue = (deadline: string) => {
  return new Date(deadline) < new Date();
};
```

### Форматирование процентов

```typescript
const formatPercentage = (value: number) => {
  return `${Math.round(value)}%`;
};
```
