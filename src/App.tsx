import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { TeacherDashboard } from './pages/teacher/Dashboard';
import { CreateTask } from './pages/teacher/CreateTask';
import { TasksList } from './pages/teacher/TasksList';
import { SubmissionsList } from './pages/teacher/SubmissionsList';
import { StudentTasks } from './pages/student/TasksList';
import { SubmitTask } from './pages/student/SubmitTask';
import { AnswerQuestions } from './pages/student/AnswerQuestions';
import { ResultPage } from './pages/student/ResultPage';
import { AnonymousTasksList } from './pages/student/AnonymousTasksList';
import { AnonymousSubmit } from './pages/student/AnonymousSubmit';
import { SubmissionSuccess } from './pages/student/SubmissionSuccess';
import './index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* Teacher Routes */}
          <Route
            path="/teacher"
            element={
              <ProtectedRoute requiredRole="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/tasks"
            element={
              <ProtectedRoute requiredRole="teacher">
                <TasksList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/tasks/create"
            element={
              <ProtectedRoute requiredRole="teacher">
                <CreateTask />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/submissions"
            element={
              <ProtectedRoute requiredRole="teacher">
                <SubmissionsList />
              </ProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentTasks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/tasks"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentTasks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/task/:id"
            element={
              <ProtectedRoute requiredRole="student">
                <SubmitTask />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/questions/:submissionId"
            element={
              <ProtectedRoute requiredRole="student">
                <AnswerQuestions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/result/:submissionId"
            element={
              <ProtectedRoute requiredRole="student">
                <ResultPage />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Home />} />
          
          {/* Anonymous Student Routes */}
          <Route path="/student/tasks-anonymous" element={<AnonymousTasksList />} />
          <Route path="/student/submit/:taskId" element={<AnonymousSubmit />} />
          <Route path="/student/submission-success" element={<SubmissionSuccess />} />
          <Route path="/student/questions/:submissionId" element={<AnswerQuestions />} />
          <Route path="/student/result/:submissionId" element={<ResultPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
