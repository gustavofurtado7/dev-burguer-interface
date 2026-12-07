import { createBrowserRouter, Navigate } from 'react-router-dom';
import {
  Login,
  Register,
  Home,
  Menu,
  Cart,
  CompletePayment,
  Checkout,
} from '../containers/';
import { Header } from '../components/Header';

function ProtectedRoute({ children }) {
  return localStorage.getItem('token') ? (
    children
  ) : (
    <Navigate to="/login" replace />
  );
}

export const routes = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <>
          <Header />
          <Home />
        </>
      </ProtectedRoute>
    ),
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/cadastro',
    element: <Register />,
  },
  {
    path: '/cardapio',
    element: <Menu />,
  },
  {
    path: '/carrinho',
    element: <Cart />,
  },
  {
    path: '/checkout',
    element: <Checkout />,
  },
  {
    path: '/complete',
    element: <CompletePayment />,
  },
]);
