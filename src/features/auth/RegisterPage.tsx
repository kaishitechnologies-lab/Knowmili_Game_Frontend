import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { env } from '@/config/env';
import { useAuthStore, type AuthUser } from '@/stores/auth.store';
import { AuthShell } from './AuthShell';

const registerSchema = z
  .object({
    displayName: z.string().min(2, 'Please enter your full name'),
    email: z.string().email('Please enter a valid email address'),
    targetTrack: z.enum(['JLPT_N5', 'JLPT_N4', 'JFT_BASIC', 'SSW_SKILL_TEST']),
    locale: z.enum(['en', 'si', 'ta', 'vi', 'id', 'ne']),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setSession = useAuthStore((state) => state.setSession);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pendingAuth, setPendingAuth] = useState<{
    user: AuthUser;
    accessToken: string;
  } | null>(null);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      targetTrack: 'JLPT_N5',
      locale: 'en',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError(null);
    try {
      const response = await fetch(`${env.VITE_API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          displayName: values.displayName,
          email: values.email,
          password: values.password,
          targetTrack: values.targetTrack,
          locale: values.locale,
        }),
      });

      const data = (await response.json()) as {
        accessToken?: string;
        user?: AuthUser;
        message?: string | string[];
      };

      if (!response.ok || !data.accessToken || !data.user) {
        const msg = Array.isArray(data.message) ? data.message[0] : data.message;
        setServerError(msg ?? 'Could not complete registration');
        return;
      }

      setPendingAuth({ user: data.user, accessToken: data.accessToken });
    } catch {
      setServerError('Unable to reach the server. Please make sure the backend is running.');
    }
  };

  return (
    <AuthShell mode="register">
      <div>
        <h1 className="text-2xl font-extrabold text-[#11183C]">Create your free account</h1>
        <p className="mt-1 text-sm text-[#5A6282]">
          Choose your exam track and preferred language to get started.
        </p>

        {serverError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#11183C]" htmlFor="reg-name">
              Full Name
            </label>
            <div className="relative mt-1">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="reg-name"
                type="text"
                placeholder="Sahan Abeysinghe"
                {...register('displayName')}
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] pr-4 pl-10 text-sm text-[#11183C] placeholder:text-slate-400 focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
              />
            </div>
            {errors.displayName && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.displayName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#11183C]" htmlFor="reg-email">
              Email Address
            </label>
            <div className="relative mt-1">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="reg-email"
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] pr-4 pl-10 text-sm text-[#11183C] placeholder:text-slate-400 focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#11183C]" htmlFor="reg-track">
                Target Exam Track
              </label>
              <select
                id="reg-track"
                {...register('targetTrack')}
                className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] px-3 text-sm text-[#11183C] focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
              >
                <option value="JLPT_N5">JLPT N5</option>
                <option value="JLPT_N4">JLPT N4</option>
                <option value="JFT_BASIC">JFT-Basic</option>
                <option value="SSW_SKILL_TEST">SSW Skill Test</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#11183C]" htmlFor="reg-locale">
                Preferred Language
              </label>
              <select
                id="reg-locale"
                {...register('locale')}
                className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] px-3 text-sm text-[#11183C] focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
              >
                <option value="en">English</option>
                <option value="si">Sinhala (සිංහල)</option>
                <option value="ta">Tamil (தமிழ்)</option>
                <option value="vi">Vietnamese</option>
                <option value="id">Indonesian</option>
                <option value="ne">Nepali</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#11183C]" htmlFor="reg-password">
                Password
              </label>
              <div className="relative mt-1">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 8 chars"
                  {...register('password')}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] pr-9 pl-10 text-sm text-[#11183C] placeholder:text-slate-400 focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#11183C]" htmlFor="reg-confirm">
                Confirm Password
              </label>
              <div className="relative mt-1">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Repeat password"
                  {...register('confirmPassword')}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-[#FAF9FE] pr-3 pl-10 text-sm text-[#11183C] placeholder:text-slate-400 focus:border-[#6C2BD9] focus:bg-white focus:outline-none"
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 h-11 w-full rounded-full bg-[#3B5BDB] text-sm font-bold text-white shadow-sm shadow-blue-500/20 hover:bg-[#2F4AC0]"
          >
            {isSubmitting ? 'Creating Account...' : 'Create Free Account'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-[#5A6282]">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#3B5BDB] hover:underline">
            Sign in instead
          </Link>
        </p>
      </div>

      {/* Verification Code (OTP) Modal */}
      {pendingAuth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-[28px] bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#E8EEF7]">
              <img
                src="/images/mascot-jump.png"
                alt="Knowmili Mascot"
                className="h-20 w-auto object-contain"
              />
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-slate-900">
              Verify Your Email
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              We sent a 6-digit verification code to{' '}
              <strong className="text-slate-800">{pendingAuth.user.email}</strong>
            </p>

            <div className="mt-6 flex justify-center gap-2">
              {otpDigits.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(-1);
                    const next = [...otpDigits];
                    next[index] = val;
                    setOtpDigits(next);
                    setOtpError(null);
                    if (val && index < 5) {
                      document.getElementById(`otp-${index + 1}`)?.focus();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
                      document.getElementById(`otp-${index - 1}`)?.focus();
                    }
                  }}
                  className="h-12 w-11 rounded-xl border border-slate-200 bg-[#F8FAFC] text-center text-lg font-extrabold text-slate-900 outline-none transition focus:border-[#3B5BDB] focus:ring-2 focus:ring-[#3B5BDB]/20"
                />
              ))}
            </div>

            {otpError && (
              <p className="mt-3 text-xs font-semibold text-rose-600">{otpError}</p>
            )}

            <Button
              type="button"
              onClick={() => {
                if (otpDigits.join('').length < 6) {
                  setOtpError('Please enter all 6 digits of your verification code.');
                  return;
                }
                setSession(pendingAuth.user, pendingAuth.accessToken);
                const redirect = searchParams.get('redirect');
                if (redirect && redirect.startsWith('/')) {
                  const finalPath = redirect.startsWith(`/${pendingAuth.user.id}/`)
                    ? redirect
                    : `/${pendingAuth.user.id}${redirect}`;
                  void navigate(finalPath);
                } else {
                  void navigate(`/${pendingAuth.user.id}/dashboard`);
                }
              }}
              className="mt-6 h-11 w-full rounded-full bg-[#3B5BDB] text-sm font-bold text-white hover:bg-[#2F4AC0]"
            >
              Verify &amp; Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <button
              type="button"
              onClick={() => {
                setOtpDigits(['', '', '', '', '', '']);
                setOtpError(null);
              }}
              className="mt-3 text-xs font-semibold text-slate-500 hover:text-[#3B5BDB]"
            >
              Didn&apos;t receive a code? Resend
            </button>
          </div>
        </div>
      )}
    </AuthShell>
  );
}
