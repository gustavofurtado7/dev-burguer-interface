import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import AppProvider from './hooks/index.jsx';
import { routes } from './routes';
import GlobalStyle from './styles/GlobalStyles.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={routes} />
      <GlobalStyle />
      <ToastContainer autoClose={2000} theme="dark" />
    </AppProvider>
  </StrictMode>,
);
