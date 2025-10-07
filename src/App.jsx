import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/LoginPage';
import { MoviesPage } from './components/MoviesPage';

function AppContent() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <MoviesPage /> : <LoginPage />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
