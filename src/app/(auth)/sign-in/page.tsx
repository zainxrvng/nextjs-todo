/* Sign-in page — glassmorphism card centered on cream background */
export default function SignInPage() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* ─── Ambient background blobs ─── */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[60%] bg-primary-fixed/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[60%] bg-secondary-fixed/20 rounded-full blur-[120px] -z-10" />

      <main className="w-full max-w-[1440px] px-margin-mobile md:px-margin-desktop flex items-center justify-center">
        {/* ─── Login card ─── */}
        <div className="w-full max-w-md glass-morphism rounded-xl cloud-shadow p-10 md:p-12 border border-surface-container-highest/30">

          {/* Brand header */}
          <header className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-fixed mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">
                task_alt
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">
              TaskSync
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Focus on what matters most.
            </p>
          </header>

          {/* Login form — no handlers, UI only */}
          <form className="space-y-6">
            {/* Email field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="font-label-md text-label-md text-on-surface-variant ml-2"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="hello@example.com"
                className="w-full px-6 py-4 rounded-full bg-surface-container-low border-none text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all font-body-md text-body-md outline-none"
              />
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-2">
                <label
                  htmlFor="password"
                  className="font-label-md text-label-md text-on-surface-variant"
                >
                  Password
                </label>
                {/* Forgot password link — no handler */}
                <a
                  href="#"
                  className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors"
                >
                  Forgot?
                </a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
                className="w-full px-6 py-4 rounded-full bg-surface-container-low border-none text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all font-body-md text-body-md outline-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-5 rounded-full cloud-shadow hover:bg-primary-container active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Sign In
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>

          {/* Create account link */}
          <footer className="mt-10 text-center">
            <p className="font-body-md text-body-md text-on-surface-variant">
              New to TaskSync?{" "}
              <a
                href="/sign-up"
                className="text-secondary font-semibold hover:underline decoration-secondary/30 underline-offset-4"
              >
                Create account
              </a>
            </p>
          </footer>
        </div>
      </main>

      {/* ─── Decorative corner elements ─── */}
      {/* Bottom-left image placeholder */}
      <div className="fixed bottom-12 left-12 hidden lg:block">
        <div className="w-32 h-32 rounded-xl overflow-hidden opacity-40 bg-primary-fixed/40" />
      </div>

      {/* Top-right status indicator */}
      <div className="fixed top-12 right-12 hidden lg:block">
        <div className="w-48 h-1 rounded-full bg-outline-variant/30 overflow-hidden">
          <div className="w-1/3 h-full bg-primary/40 rounded-full" />
        </div>
        <p className="font-label-md text-label-md text-outline mt-2 text-right">
          SYSTEM STABLE
        </p>
      </div>
    </div>
  );
}
