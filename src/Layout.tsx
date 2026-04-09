import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import { useAtomValue } from 'jotai';
import { currentUserAtom } from './modules/auth/current-user.state';

export default function Layout() {
  const currentUser = useAtomValue(currentUserAtom);

  if (!currentUser) return <Navigate to="/signin" />;

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Outlet />
      </div>
    </div>
  );
}
