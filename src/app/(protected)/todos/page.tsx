/* User task dashboard — sidebar + top nav + progress ring + task list */
export default function TodosPage() {
  return (
    <div className="bg-background text-on-background font-body-md text-body-md min-h-screen">

      {/* ─── Sidebar (desktop only) ─── */}
      <aside className="fixed left-0 top-0 hidden md:flex flex-col h-screen w-64 bg-surface-container-low py-8 px-4 border-r border-outline-variant/30 shadow-[40px_0_60px_rgba(0,0,0,0.03)] z-40">
        {/* Brand */}
        <div className="mb-12 px-4">
          <h1 className="font-headline-md text-headline-md text-primary">TaskSync Pro</h1>
          <p className="font-label-md text-label-md opacity-60">Productivity Suite</p>
        </div>

        {/* Nav links */}
        <nav className="flex-1 space-y-2">
          {/* Active: My Tasks */}
          <a
            href="#"
            className="flex items-center gap-3 bg-primary-container text-on-primary-container rounded-full px-4 py-3 active:scale-[0.98] transition-transform font-label-md text-label-md"
          >
            <span className="material-symbols-outlined">assignment_turned_in</span>
            <span>My Tasks</span>
          </a>

          {/* Settings */}
          <a
            href="#"
            className="flex items-center gap-3 text-on-surface-variant px-4 py-3 hover:text-primary hover:bg-surface-container-high transition-all duration-200 font-label-md text-label-md rounded-full"
          >
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </a>
        </nav>

        {/* Bottom utility links */}
        <div className="mt-auto pt-8 border-t border-outline-variant/20 flex flex-col gap-2">
          <a
            href="#"
            className="flex items-center gap-3 text-on-surface-variant px-4 py-2 hover:text-primary transition-colors font-label-md text-label-md"
          >
            <span className="material-symbols-outlined">help</span>
            <span>Help Center</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 text-on-surface-variant px-4 py-2 hover:text-primary transition-colors font-label-md text-label-md"
          >
            <span className="material-symbols-outlined">logout</span>
            <span>Sign Out</span>
          </a>
        </div>
      </aside>

      {/* ─── Main content area ─── */}
      <main className="md:ml-64 min-h-screen flex flex-col">

        {/* ─── Top navigation bar ─── */}
        <header className="fixed top-0 right-0 left-0 md:left-64 bg-surface/80 backdrop-blur-xl z-30 shadow-[0_20px_50px_rgba(81,96,81,0.08)]">
          <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-[1440px] mx-auto">
            {/* Mobile brand name */}
            <div className="md:hidden">
              <span className="font-headline-md text-headline-md text-primary">TaskSync</span>
            </div>
            {/* Desktop breadcrumb */}
            <div className="hidden md:block">
              <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
                Dashboard / My Tasks
              </span>
            </div>
            {/* Actions */}
            <div className="flex items-center gap-gutter">
              <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
                notifications
              </button>
              {/* Avatar placeholder */}
              <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-fixed border-2 border-primary-container" />
            </div>
          </div>
        </header>

        {/* ─── Content canvas ─── */}
        <div className="flex-1 mt-20 px-margin-mobile md:px-margin-desktop pb-24 max-w-[900px] mx-auto w-full">

          {/* ─── Hero: progress ring + headline ─── */}
          <section className="py-section-gap flex flex-col items-center text-center">
            {/* Circular progress ring — 75% */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Track ring */}
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-surface-container-high"
                  />
                  {/* Progress ring (75%) */}
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray="364.42"
                    strokeDashoffset="91.1"
                    strokeLinecap="round"
                    className="text-primary transition-all duration-1000 ease-out"
                  />
                </svg>
                {/* Percentage label */}
                <div className="absolute flex flex-col items-center">
                  <span className="font-headline-md text-headline-md text-on-surface">75%</span>
                </div>
              </div>
              <p className="mt-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                75% of daily goals met
              </p>
            </div>

            <h2 className="font-headline-xl text-headline-xl text-on-surface mb-4">
              Focus on what matters.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mb-12">
              Take a breath and organize your day. One task at a time, toward
              your goals.
            </p>

            {/* New task button — no handler */}
            <button className="bg-primary hover:bg-primary/90 text-on-primary px-8 py-4 rounded-full flex items-center gap-3 shadow-[0_15px_30px_rgba(81,96,81,0.2)] active:scale-95 transition-all duration-300 font-label-md text-label-md">
              <span className="material-symbols-outlined">add</span>
              <span>New Task</span>
            </button>
          </section>

          {/* ─── Task list ─── */}
          <section className="space-y-4">
            {/* Section header */}
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-headline-md text-headline-md">Today&apos;s Focus</h3>
              <span className="font-label-md text-label-md text-primary bg-primary-fixed px-4 py-1 rounded-full">
                4 Tasks Remaining
              </span>
            </div>

            {/* Task 1 — pending */}
            <div className="group bg-surface-container-low p-6 rounded-xl flex items-center gap-6 shadow-[0_30px_60px_rgba(81,96,81,0.03)] hover:shadow-[0_30px_60px_rgba(81,96,81,0.06)] transition-all duration-300">
              {/* Empty checkbox */}
              <div className="relative w-8 h-8 rounded-lg border-2 border-outline-variant group-hover:border-primary flex items-center justify-center cursor-pointer transition-colors bg-surface-container-lowest" />
              <div className="flex-1">
                <h4 className="font-body-lg text-body-lg text-on-surface font-semibold">
                  Review creative brief for Project Gaia
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant opacity-70">
                  Focus on the environmental impact sections.
                </p>
              </div>
              <span className="font-label-md text-label-md text-on-secondary-container bg-secondary-container/30 px-3 py-1 rounded-full">
                10:00 AM
              </span>
            </div>

            {/* Task 2 — pending */}
            <div className="group bg-surface-container-low p-6 rounded-xl flex items-center gap-6 shadow-[0_30px_60px_rgba(81,96,81,0.03)] hover:shadow-[0_30px_60px_rgba(81,96,81,0.06)] transition-all duration-300">
              <div className="relative w-8 h-8 rounded-lg border-2 border-outline-variant group-hover:border-primary flex items-center justify-center cursor-pointer transition-colors bg-surface-container-lowest" />
              <div className="flex-1">
                <h4 className="font-body-lg text-body-lg text-on-surface font-semibold">
                  Weekly team synchronization
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant opacity-70">
                  Discussing Q3 roadmaps and wellness initiatives.
                </p>
              </div>
              <span className="font-label-md text-label-md text-on-primary-fixed-variant bg-primary-fixed px-3 py-1 rounded-full">
                2:30 PM
              </span>
            </div>

            {/* Task 3 — completed */}
            <div className="group bg-surface-container/40 p-6 rounded-xl flex items-center gap-6 opacity-50 transition-all duration-300">
              {/* Filled checkbox */}
              <div className="relative w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-on-primary text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-body-lg text-body-lg text-on-surface font-semibold line-through">
                  Mindful morning stretching
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant line-through">
                  15 minutes of guided movement.
                </p>
              </div>
              <span className="font-label-md text-label-md text-on-surface-variant bg-surface-variant px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                Done
              </span>
            </div>

            {/* Task 4 — pending */}
            <div className="group bg-surface-container-low p-6 rounded-xl flex items-center gap-6 shadow-[0_30px_60px_rgba(81,96,81,0.03)] hover:shadow-[0_30px_60px_rgba(81,96,81,0.06)] transition-all duration-300">
              <div className="relative w-8 h-8 rounded-lg border-2 border-outline-variant group-hover:border-primary flex items-center justify-center cursor-pointer transition-colors bg-surface-container-lowest" />
              <div className="flex-1">
                <h4 className="font-body-lg text-body-lg text-on-surface font-semibold">
                  Finalize quarterly wellness report
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant opacity-70">
                  Export PDF and send to the board members.
                </p>
              </div>
              <span className="font-label-md text-label-md text-on-secondary-container bg-secondary-container/30 px-3 py-1 rounded-full">
                5:00 PM
              </span>
            </div>
          </section>

          {/* ─── Decorative empty-state placeholder ─── */}
          <div className="mt-section-gap opacity-40">
            <div className="h-64 rounded-xl bg-gradient-to-br from-primary-fixed to-surface-container flex items-center justify-center border-2 border-dashed border-outline-variant/50">
              <div className="text-center">
                <span className="material-symbols-outlined text-4xl text-primary/40 mb-2">
                  spa
                </span>
                <p className="font-body-md text-on-surface-variant italic">
                  The soul grows by subtraction.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Footer ─── */}
        <footer className="mt-auto w-full py-12 bg-surface-container border-t border-outline-variant/10">
          <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto gap-gutter">
            <span className="font-body-md text-body-md text-on-surface-variant">
              © 2024 TaskSync Productivity. All rights reserved.
            </span>
            <div className="flex gap-6">
              <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                Security
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* ─── Bottom nav (mobile only) ─── */}
      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-surface-container-high/90 backdrop-blur-xl px-8 py-4 rounded-full flex items-center gap-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-50">
        {/* Active: Tasks */}
        <button className="flex flex-col items-center gap-1 text-primary">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            assignment_turned_in
          </span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Tasks</span>
        </button>
        {/* Settings */}
        <button className="flex flex-col items-center gap-1 text-on-surface-variant">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Settings</span>
        </button>
      </nav>
    </div>
  );
}
