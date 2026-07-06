import { Outlet } from 'react-router-dom';
import TopNav from '../components/TopNav';
import Footer from '../components/Footer';

export default function PublicLayout() {
  return (
    <>
      <TopNav />
      <Outlet />
      <Footer />
    </>
  );
}
