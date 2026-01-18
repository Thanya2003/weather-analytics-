import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { AuthProvider } from './components/Auth/AuthProvider';
import { ProtectedRoute, PublicRoute } from './components/Auth/ProtectedRoute';
import { Login } from './components/Auth/Login';
import { Dashboard } from './components/Dashboard';
import { ErrorBoundary } from './components/Common/ErrorBoundary';
import './styles/variables.css';
import './styles/animations.css';
import './index.css';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ErrorBoundary>
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                }
              />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </Provider>
  );
};

export default App;