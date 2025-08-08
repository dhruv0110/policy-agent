import AuthForm from '../../components/AuthForm';
import Link from 'next/link';
import { useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/router';

export default function LoginPage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn) {
      router.push('/');
    }
  }, [isLoggedIn, router]);

  if (isLoggedIn) return null; // or a loading spinner

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <AuthForm type="login" />
      <div className="mt-4 text-center">
        <Link href="/auth/forgot-password" className="text-blue-500">
          Forgot password?
        </Link>
        <span className="mx-2">|</span>
        <Link href="/auth/register" className="text-blue-500">
          Create account
        </Link>
      </div>
    </div>
  );
}