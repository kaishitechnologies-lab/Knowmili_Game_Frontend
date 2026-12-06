import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { env } from '@/config/env';
import { useAuthStore, type AuthUser } from '@/stores/auth.store';
import { AuthShell } from './AuthShell';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setSession = useAuthStore((state) => state.setSession);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: true },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null);
    try {
      const response = await fetch(`${env.VITE_API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      });

      const data = (await response.json()) as {
        accessToken?: string;
        user?: AuthUser;
        message?: string | string[];
      };

      if (!response.ok || !data.accessToken || !data.user) {
        const msg = Array.isArray(data.message) ? data.message[0] : data.message;
        setServerError(msg ?? 'Invalid email or password');
        return;
      }

      setSession(data.user, data.accessToken);
      const redirect = searchParams.get('redirect');
      if (redirect && redirect.startsWith('/')) {
        const finalPath = redirect.startsWith(`/${data.user.id}/`)
          ? redirect
          : `/${data.user.id}${redirect}`;
        void navigate(finalPath);
      } else {
        void navigate(`/${data.user.id}/dashboard`);
      }
    } catch {
      setServerError('Unable to reach the server. Please make sure the backend is running.');
    }
  };

  return (
    <AuthShell mode="login">
      <div>
        <h1 className="text-2xl font-extrabold text-[#11183C]">Welcome back</h1>
        <p className="mt-1 text-sm text-[#5A6282]">
          Sign in to continue your JLPT, JFT-Basic, or SSW preparation.
        </p>

        {serverError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#11183C]" htmlFor="login-email">
              Email Address
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                className="h-11 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] pr-4 pl-10 text-sm text-[#11183C] placeholder:text-slate-400 focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-[#11183C]" htmlFor="login-password">
                Password
              </label>
              <Link to="/login" className="text-xs font-semibold text-[#6C2BD9] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                {...register('password')}
                className="h-11 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] pr-10 pl-10 text-sm text-[#11183C] placeholder:text-slate-400 focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.password.message}</p>
            )}
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-[#475073]">
            <input
              type="checkbox"
              {...register('rememberMe')}
              className="h-4 w-4 rounded border-slate-300 accent-[#6C2BD9]"
            />
            <span>Keep me signed in on this device</span>
          </label>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full rounded-full bg-[#3B5BDB] text-sm font-bold text-white shadow-sm shadow-blue-500/20 hover:bg-[#2F4AC0]"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#5A6282]">
          New to Knowmili?{' '}
          <Link to="/register" className="font-bold text-[#6C2BD9] hover:underline">
            Create a free account
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
