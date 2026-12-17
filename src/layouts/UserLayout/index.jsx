import { Outlet } from 'react-router-dom';
import { Header } from '../../components';

export function UserLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
