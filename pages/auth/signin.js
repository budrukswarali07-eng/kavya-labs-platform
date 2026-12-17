import { getProviders, signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const ERROR_MESSAGES = {
  OAuthSignin: 'Could not start the Google sign-in flow. Please verify OAuth credentials.',
  OAuthCallback: 'Google authentication returned an unexpected error. Please try again.',
  OAuthAccountNotLinked: 'This email is already linked to another sign-in method.',
  Callback: 'Sign-in callback failed. Please check your NEXTAUTH_URL configuration.',
  AccessDenied: 'Access was denied. Please grant permission to continue.',
  Default: 'Unable to sign in right now. Please try again.',
};

export default function SignInPage({ providers }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { error, callbackUrl } = router.query;
  const targetUrl = typeof callbackUrl === 'string' ? callbackUrl : '/dashboard';

  useEffect(() => {
    if (status === 'authenticated' && session) {
      router.replace(targetUrl);
    }
  }, [status, session, router, targetUrl]);

  const errorMessage = error ? (ERROR_MESSAGES[error] || ERROR_MESSAGES.Default) : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center px-4">
      <Head>
        <title>Sign In — Kavya Labs</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur">
        <div className="mb-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold">KL</span>
            Kavya Labs
          </Link>
          <h1 className="mt-4 text-2xl font-semibold text-white">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign in with your Google account to access your AI workflow workspace.
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            {errorMessage}
          </div>
        )}

        <div className="space-y-3">
          {providers && providers.google ? (
            <button
              type="button"
              onClick={() => signIn('google', { callbackUrl: targetUrl })}
              className="w-full flex items-center justify-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
              </svg>
              Continue with Google
            </button>
          ) : (
            <button
              type="button"
              onClick={() => signIn('google', { callbackUrl: targetUrl })}
              className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Sign In with Google
            </button>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Protected by NextAuth.js &amp; Google OAuth 2.0 (Milestone 2).
        </p>

        <div className="mt-5 border-t border-slate-800 pt-4 text-center">
          <Link href="/" className="text-xs font-medium text-indigo-400 hover:text-indigo-300">
            &larr; Back to Kavya Labs landing page
          </Link>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  const providers = await getProviders();
  return {
    props: { providers: providers || {} },
  };
}
