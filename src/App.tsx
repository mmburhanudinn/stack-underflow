import type { ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { QuestionProvider } from "./context/QuestionContext";
import LoginPage from "./pages/LoginPage";
import QuestionListPage from "./pages/QuestionListPage";
import QuestionDetailPage from "./pages/QuestionDetailPage"
import AppHeader from "./components/AppHeader"

const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  return user ? <>{children}</> : <Navigate to="/" />;
};

function App() {
  return (
    <AuthProvider>
      <QuestionProvider>
        <BrowserRouter>
          <AppHeader />

          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route
              path="/questions"
              element={
                <PrivateRoute>
                  <QuestionListPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/questions/:id"
              element={
                <PrivateRoute>
                  <QuestionDetailPage />
                </PrivateRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </QuestionProvider>
    </AuthProvider>
  );
}

export default App;