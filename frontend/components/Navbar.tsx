import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { logout, loading, isLoggedIn } = useAuth();

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-white font-bold text-xl">
          Policy Agent
        </Link>

        <div className="flex space-x-4">
           {isLoggedIn ? (
        <button onClick={logout} disabled={loading}>
          {loading ? 'Logging out...' : 'Logout'}
        </button>
      ) : (
        <>
          <Link href="/auth/login">Login</Link>
          <Link href="/auth/register">Sign Up</Link>
        </>
      )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;