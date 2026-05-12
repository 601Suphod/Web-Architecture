import Navbar from './Navbar';
import Footer from './Footer';

export default function PublicShell({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </>
  );
}
