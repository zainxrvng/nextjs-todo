/* Sign-up page — card with form, social buttons, ambient background blobs */
export default function SignUpPage() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      {/* ─── Main canvas ─── */}
      <main className="flex-grow flex items-center justify-center px-margin-mobile md:px-margin-desktop py-section-gap">
        <div className="w-full max-w-md">

          {/* ─── Logo + tagline ─── */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-primary-container rounded-xl flex items-center justify-center mb-6 cloud-shadow">
              <span className="material-symbols-outlined text-on-primary-container text-4xl">
                task_alt
              </span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-on-surface mb-2">
              Join TaskSync
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant text-center max-w-[280px]">
              Begin your journey towards mindful productivity and digital
              wellness.
            </p>
          </div>

          {/* ─── Form card ─── */}
          <div className="bg-surface-container-low rounded-xl p-10 cloud-shadow border border-surface-variant/30">
            <form className="space-y-6">

              {/* Full name */}
              <div className="space-y-2">
                <label
                  htmlFor="full-name"
                  className="block font-label-md text-label-md text-on-surface-variant px-2"
                >
                  Full Name
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                    person
                  </span>
                  <input
                    id="full-name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-surface-variant/40 border-none rounded-full py-4 pl-12 pr-6 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/20 soft-inset transition-all outline-none"
                  />
                </div>
              </div>

              {/* Work email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block font-label-md text-label-md text-on-surface-variant px-2"
                >
                  Work Email
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                    mail
                  </span>
                  <input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    className="w-full bg-surface-variant/40 border-none rounded-full py-4 pl-12 pr-6 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/20 soft-inset transition-all outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block font-label-md text-label-md text-on-surface-variant px-2"
                >
                  Password
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                    lock
                  </span>
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-surface-variant/40 border-none rounded-full py-4 pl-12 pr-6 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/20 soft-inset transition-all outline-none"
                  />
                </div>
              </div>

              {/* Terms checkbox */}
              <div className="flex items-start gap-3 px-2 pt-2">
                <div className="flex items-center h-5">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/30 bg-surface-variant/40"
                  />
                </div>
                <label
                  htmlFor="terms"
                  className="font-body-md text-[13px] text-on-surface-variant leading-relaxed"
                >
                  I agree to the{" "}
                  <a href="#" className="text-primary font-medium hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-primary font-medium hover:underline">
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-full cloud-shadow hover:bg-primary-container hover:text-on-primary-container active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Create Free Account
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>

            {/* ─── Divider ─── */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-surface-variant" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-surface-container-low px-4 text-on-surface-variant/60 font-label-md text-[12px]">
                  OR CONTINUE WITH
                </span>
              </div>
            </div>

            {/* ─── Social sign-up buttons — no handlers ─── */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 bg-surface-container-high py-3 rounded-full hover:bg-surface-variant transition-colors border border-outline-variant/10">
                {/* Google logo placeholder */}
                <div className="w-5 h-5 rounded-full bg-secondary-fixed flex items-center justify-center text-[10px] font-bold text-on-secondary-fixed opacity-70">
                  G
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Google
                </span>
              </button>
              <button className="flex items-center justify-center gap-3 bg-surface-container-high py-3 rounded-full hover:bg-surface-variant transition-colors border border-outline-variant/10">
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                  phone_iphone
                </span>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Apple
                </span>
              </button>
            </div>
          </div>

          {/* Sign in link */}
          <p className="mt-8 text-center font-body-md text-body-md text-on-surface-variant">
            Already have an account?{" "}
            <a
              href="/sign-in"
              className="text-primary font-semibold hover:underline decoration-2 underline-offset-4 ml-1"
            >
              Sign in
            </a>
          </p>
        </div>
      </main>

      {/* ─── Ambient background blobs ─── */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-fixed-dim/20 rounded-full blur-[120px] -z-10" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary-fixed-dim/20 rounded-full blur-[100px] -z-10" />
    </div>
  );
}
