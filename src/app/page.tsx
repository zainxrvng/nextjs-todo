/* Landing page — Organic Minimalist design */
export default function LandingPage() {
  return (
    <>
      {/* ─── Top Navigation ─── */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(81,96,81,0.08)]">
        <div className="flex justify-between items-center px-margin-desktop py-4 max-w-[1440px] mx-auto">
          {/* Logo + nav links */}
          <div className="flex items-center gap-8">
            <span className="font-headline-md text-headline-md text-primary">
              TaskSync
            </span>
            <div className="hidden md:flex gap-6">
              <a
                href="#"
                className="text-primary border-b-2 border-primary pb-1 font-body-md text-body-md hover:bg-surface-container-high/50 transition-all duration-300"
              >
                Dashboard
              </a>
              <a
                href="#"
                className="text-on-surface-variant hover:text-primary font-body-md text-body-md hover:bg-surface-container-high/50 transition-all duration-300"
              >
                Projects
              </a>
              <a
                href="#"
                className="text-on-surface-variant hover:text-primary font-body-md text-body-md hover:bg-surface-container-high/50 transition-all duration-300"
              >
                Calendar
              </a>
              <a
                href="#"
                className="text-on-surface-variant hover:text-primary font-body-md text-body-md hover:bg-surface-container-high/50 transition-all duration-300"
              >
                Admin
              </a>
            </div>
          </div>

          {/* Nav actions */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-surface-container-high/50 rounded-full px-4 py-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-sm mr-2">search</span>
              <span className="text-sm">Search</span>
            </div>
            <button className="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-high/50 rounded-full transition-all">
              notifications
            </button>
            <button className="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-high/50 rounded-full transition-all">
              settings
            </button>
            <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-md hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-95">
              New Task
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* ─── Hero Section ─── */}
        <section className="relative min-h-[921px] flex items-center justify-center pt-24 overflow-hidden">
          {/* Background image (contains phone mockup) + gradient overlay */}
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-bg-2k-Picsart-AiImageEnhancer.jpg"
              alt="Forest glade with TaskSync app on mobile"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
          </div>

          {/* Hero content */}
          <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">
            <div className="inline-block bg-white/40 backdrop-blur-md px-6 py-2 rounded-full mb-8 text-primary border border-white/20">
              <span className="font-label-md">Breathe In. Plan Out.</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-on-background mb-6 italic">
              Simply Productive.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
              A calm workspace for focused minds. Organize your days with the
              gentle rhythm of nature, free from digital clutter and noise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-md text-lg cloud-shadow hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-[0.98]">
                Start Free Trial
              </button>
              <button className="bg-white/60 backdrop-blur-md text-primary border border-primary/10 px-10 py-4 rounded-full font-label-md text-lg hover:bg-white transition-all active:scale-[0.98]">
                Watch the Film
              </button>
            </div>
          </div>
        </section>

        {/* ─── Features Bento Grid ─── */}
        <section className="px-margin-desktop py-section-gap max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Mindful Task Management — large card */}
            <div className="md:col-span-8 bg-surface-container-low rounded-xl p-10 cloud-shadow flex flex-col justify-between min-h-[400px]">
              <div>
                <span className="material-symbols-outlined text-primary text-4xl mb-6">
                  spa
                </span>
                <h2 className="font-headline-lg text-headline-lg mb-4">
                  Mindful Task Management
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  Our interface uses soft tactility and ambient depth to keep
                  you grounded while you work through your complex projects.
                </p>
              </div>
              <div className="flex gap-4 mt-8">
                <span className="bg-primary-fixed text-on-primary-fixed px-4 py-2 rounded-full font-label-md text-xs">
                  Wellness First
                </span>
                <span className="bg-tertiary-fixed text-on-tertiary-fixed px-4 py-2 rounded-full font-label-md text-xs">
                  Zero Noise
                </span>
              </div>
            </div>

            {/* Team Harmony — small card */}
            <div className="md:col-span-4 bg-primary-container text-on-primary-container rounded-xl p-10 cloud-shadow flex flex-col justify-center text-center">
              <span className="material-symbols-outlined text-5xl mb-4">
                nest_multi_room
              </span>
              <h3 className="font-headline-md text-headline-md mb-2">
                Team Harmony
              </h3>
              <p className="font-label-md opacity-90">
                Collaborate without the chaos. Share spaces that feel like home.
              </p>
            </div>

            {/* Visual Clarity — small card */}
            <div className="md:col-span-4 bg-surface-container rounded-xl p-8 cloud-shadow">
              <div className="bg-white/50 rounded-lg p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-2 w-24 bg-primary/20 rounded-full" />
                  <div className="h-4 w-4 bg-primary/40 rounded-full" />
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-primary/10 rounded-full" />
                  <div className="h-2 w-4/5 bg-primary/10 rounded-full" />
                </div>
              </div>
              <h3 className="font-label-md text-on-surface mb-2">
                Visual Clarity
              </h3>
              <p className="text-sm text-on-surface-variant">
                Clean, organic charts that prioritize understanding over data
                overload.
              </p>
            </div>

            {/* Natural Flow — wide card with overlay */}
            <div className="md:col-span-8 bg-surface-container-high rounded-xl p-10 cloud-shadow relative overflow-hidden group">
              {/* Dew drop leaf image — subtle background texture */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWvClAjwpR13NCLwf_L30TpkPkRdh8TZlgT6TiqgWUYPLX19ssiMspCMMZLEvFinrRwa9Q9vst_VfHju4VyclxWUqWjtGioBQF41NTS_oT_MLEHJC_W8hH17EiyZPwCMRbuYhx2Spvw-XqLPrKOzkOC8I1FYor-wvGWGqbPQoy3NIgl3llee9_z-d8pQQmYFNpWNNjPckUy3HrwgGJkU3Ba5UI1C61NB-ovDW3h4g9HY5c6p149_-eAGcClO4La7Vb5FYTigYbM84"
                alt="Dew drops on leaf"
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="relative z-10">
                <h3 className="font-headline-lg text-headline-lg mb-4">
                  Natural Flow
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                  Experience productivity that feels like a natural extension of
                  your day. No aggressive notifications, just gentle nudges.
                </p>
                <button className="mt-8 text-primary font-label-md flex items-center gap-2 hover:translate-x-2 transition-transform">
                  Explore the Philosophy{" "}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Testimonials ─── */}
        <section className="py-section-gap bg-surface-container-lowest">
          <div className="px-margin-desktop max-w-[1440px] mx-auto text-center">
            <h2 className="font-headline-xl text-headline-xl mb-16 italic">
              Loved by Mindful Creators
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Testimonial 1 */}
              <div className="space-y-4">
                <p className="font-body-lg italic text-on-surface">
                  &ldquo;TaskSync has transformed my morning routine. I no
                  longer feel rushed; I feel prepared and peaceful.&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed" />
                  <span className="font-label-md">Elena Rose, Designer</span>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="space-y-4">
                <p className="font-body-lg italic text-on-surface">
                  &ldquo;The most beautiful interface I&apos;ve ever used. It
                  actually makes me want to organize my complex projects.&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed" />
                  <span className="font-label-md">Marcus Thorne, Architect</span>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="space-y-4">
                <p className="font-body-lg italic text-on-surface">
                  &ldquo;It&apos;s not just a tool, it&apos;s a digital
                  sanctuary. My cognitive load has decreased significantly since
                  switching.&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed" />
                  <span className="font-label-md">Sarah Chen, Author</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Email CTA ─── */}
        <section className="px-margin-desktop py-section-gap">
          <div className="bg-primary/5 rounded-xl p-16 text-center max-w-5xl mx-auto cloud-shadow border border-primary/5">
            <h2 className="font-headline-lg text-headline-lg mb-6">
              Ready to find your focus?
            </h2>
            <p className="font-body-md text-on-surface-variant mb-10 max-w-xl mx-auto">
              Join 50,000+ people who have reclaimed their attention and
              simplified their productivity journey.
            </p>
            <div className="bg-surface p-2 rounded-full max-w-md mx-auto flex items-center shadow-inner border border-outline-variant/30">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-transparent border-none focus:ring-0 flex-grow px-6 font-body-md text-on-surface outline-none"
              />
              <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md hover:bg-primary-container transition-all">
                Get Started
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="w-full py-12 mt-section-gap bg-surface-container">
        <div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop max-w-[1440px] mx-auto gap-gutter">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="font-headline-md text-headline-md text-secondary">
              TaskSync
            </span>
            <p className="text-on-surface-variant font-body-md text-sm">
              © 2024 TaskSync Productivity. All rights reserved.
            </p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md">
              Privacy Policy
            </a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md">
              Terms of Service
            </a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md">
              Security
            </a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md">
              Status
            </a>
          </div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer transition-colors">
              language
            </span>
            <span className="material-symbols-outlined text-secondary hover:text-primary cursor-pointer transition-colors">
              eco
            </span>
          </div>
        </div>
      </footer>

      {/* ─── Floating Action Button ─── */}
      <button className="fixed bottom-8 right-8 bg-primary text-on-primary w-14 h-14 rounded-full flex items-center justify-center cloud-shadow hover:scale-110 active:scale-95 transition-all z-40 group">
        <span className="material-symbols-outlined">add</span>
        {/* Tooltip label */}
        <span className="absolute right-16 bg-white px-4 py-2 rounded-full text-primary font-label-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          New Task
        </span>
      </button>
    </>
  );
}
