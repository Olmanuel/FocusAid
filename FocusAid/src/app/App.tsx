import { RouterProvider } from 'react-router';
import { useMemo } from 'react';
import { AppProvider } from './context/AppContext';
import { createRouter } from './routes';

function AppRouter() {
  const router = useMemo(() => createRouter(), []);
  return <RouterProvider router={router} />;
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
