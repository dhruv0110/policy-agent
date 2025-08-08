import AuthForm from '../../components/AuthForm';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <AuthForm type="register" />
      <div className="mt-4 text-center">
        <Link href="/auth/login" className="text-blue-500">
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
}