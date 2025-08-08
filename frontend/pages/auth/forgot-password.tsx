import { useForm } from 'react-hook-form';
import { forgotPassword } from '../../lib/api';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();

  const onSubmit = async (data: any) => {
    try {
      await forgotPassword(data.email);
      toast.success('Reset link sent to your email');
      router.push('/auth/login');
    } catch (err) {
      const errorMsg =
        typeof err === 'object' &&
        err !== null &&
        'response' in err &&
        typeof (err as any).response?.data?.error === 'string'
          ? (err as any).response.data.error
          : 'Failed to send reset email';
      toast.error(errorMsg);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Forgot Password</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>Email</label>
          <input
            type="email"
            {...register('email', { required: true })}
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Send Reset Link
        </button>
      </form>
      <div className="mt-4 text-center">
        <Link href="/auth/login" className="text-blue-500">
          Back to Login
        </Link>
      </div>
    </div>
  );
}