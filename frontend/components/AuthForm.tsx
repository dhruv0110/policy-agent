import { useForm } from 'react-hook-form';
import { useAuth } from '../hooks/useAuth';

type AuthFormProps = {
  type: 'login' | 'register' | 'forgot';
};
type FormData = {
  email: string;
  password: string;
};
export default function AuthForm({ type }: AuthFormProps) {
 const { register: authRegister, login, loading } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    if (type === 'login') login(data.email, data.password);
    else if (type === 'register') authRegister(data.email, data.password);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>Email</label>
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
          className="w-full p-2 border rounded"
        />
        {typeof errors.email?.message === 'string' && (
          <p className="text-red-500">{errors.email.message}</p>
        )}
      </div>

      {type !== 'forgot' && (
        <div>
          <label>Password</label>
          <input
            type="password"
            {...register('password', { 
              required: 'Password is required',
              minLength: { value: 6, message: 'Minimum 6 characters' }
            })}
            className="w-full p-2 border rounded"
          />
          {typeof errors.password?.message === 'string' && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Processing...' : type.toUpperCase()}
      </button>
    </form>
  );
}