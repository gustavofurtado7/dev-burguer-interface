import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { ThemeProvider } from 'styled-components';
import AppProvider from './hooks/index.jsx';
import { Router } from './routes';
import GlobalStyle from './styles/GlobalStyles.js';
import { standardTheme } from './styles/themes/standard.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={standardTheme}>
      <AppProvider>
        <BrowserRouter>
          <Router />
        </BrowserRouter>
        <GlobalStyle />
        <ToastContainer autoClose={2000} theme="dark" />
      </AppProvider>
    </ThemeProvider>
  </StrictMode>,
);
