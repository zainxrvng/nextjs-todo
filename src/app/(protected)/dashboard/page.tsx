/* Admin dashboard — metric cards + activity feed + sidebar insights + bottom nav */
export default function AdminDashboardPage() {
  return (
    <div className="bg-background font-body-md text-body-md min-h-screen overflow-x-hidden">

      {/* ─── Top navigation bar ─── */}
      <header className="bg-surface/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
        <nav className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-7xl mx-auto">
          {/* Brand + nav links */}
          <div className="flex items-center gap-8">
            <span className="font-headline-md text-headline-md font-medium text-primary">
              TaskSync
            </span>
            <div className="hidden md:flex gap-6 items-center">
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all duration-300 font-label-md text-label-md">
                Features
              </a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all duration-300 font-label-md text-label-md">
                Pricing
              </a>
            </div>
          </div>

          {/* Nav actions */}
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-high/50 rounded-full transition-all duration-300">
              notifications
            </button>
            <button className="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container-high/50 rounded-full transition-all duration-300">
              settings
            </button>
            {/* Avatar placeholder */}
            <div className="w-10 h-10 rounded-full bg-primary-fixed overflow-hidden" />
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-12 mb-24">

        {/* ─── Hero header ─── */}
        <section className="mb-12">
          <h1 className="font-headline-xl text-headline-xl text-primary mb-2">
            System Overview
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            A peaceful snapshot of your platform&apos;s health and activity.
            Everything is breathing smoothly today.
          </p>
        </section>

        {/* ─── Metric cards ─── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-section-gap">

          {/* Total Users */}
          <div className="bg-surface-container-low p-8 rounded-xl cloud-shadow flex flex-col justify-between h-48">
            <div>
              <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">group</span>
                Total Users
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary mt-2">12,842</h2>
            </div>
            <div className="flex items-center gap-2 text-primary font-label-md">
              <span className="material-symbols-outlined text-[16px]">trending_up</span>
              <span>+4.2% from last week</span>
            </div>
          </div>

          {/* Active Tasks */}
          <div className="bg-surface-container-low p-8 rounded-xl cloud-shadow flex flex-col justify-between h-48">
            <div>
              <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">checklist</span>
                Active Tasks
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary mt-2">4,109</h2>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant font-label-md">
              <span className="material-symbols-outlined text-[16px]">sync</span>
              <span>Current concurrent load</span>
            </div>
          </div>

          {/* System Health */}
          <div className="bg-surface-container-low p-8 rounded-xl cloud-shadow flex flex-col justify-between h-48">
            <div>
              <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">favorite</span>
                System Health
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary mt-2">99.9%</h2>
            </div>
            <div className="flex items-center gap-2 text-primary font-label-md">
              {/* Pulsing dot */}
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>All services operational</span>
            </div>
          </div>
        </section>

        {/* ─── Main content: activity feed + insights ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Activity Feed */}
          <section className="lg:col-span-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-headline-md text-primary">
                Recent Activity
              </h3>
              {/* Export button — no handler */}
              <button className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2 rounded-full hover:bg-primary-container transition-all active:scale-95">
                Export Log
              </button>
            </div>

            <div className="space-y-4">
              {/* Activity: User Onboarding */}
              <div className="bg-surface-container-low p-6 rounded-xl flex items-start gap-6 group hover:bg-surface-container-high transition-colors duration-300">
                <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-on-secondary-fixed">person_add</span>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between mb-1">
                    <span className="font-label-md text-label-md text-primary">User Onboarding</span>
                    <span className="text-on-surface-variant text-[12px]">2 mins ago</span>
                  </div>
                  <p className="text-on-surface-variant">
                    New user{" "}
                    <span className="text-on-surface font-medium">Elena Vance</span>{" "}
                    has joined the &ldquo;Marketing Excellence&rdquo; workspace.
                  </p>
                </div>
              </div>

              {/* Activity: System Update */}
              <div className="bg-surface-container-low p-6 rounded-xl flex items-start gap-6 group hover:bg-surface-container-high transition-colors duration-300">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-on-primary-fixed">terminal</span>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between mb-1">
                    <span className="font-label-md text-label-md text-primary">System Update</span>
                    <span className="text-on-surface-variant text-[12px]">45 mins ago</span>
                  </div>
                  <p className="text-on-surface-variant">
                    Automated database optimization completed.{" "}
                    <span className="text-on-surface font-medium">1.2GB</span> of cache space
                    reclaimed.
                  </p>
                </div>
              </div>

              {/* Activity: Security Protocol */}
              <div className="bg-surface-container-low p-6 rounded-xl flex items-start gap-6 group hover:bg-surface-container-high transition-colors duration-300">
                <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-on-surface-variant">shield</span>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between mb-1">
                    <span className="font-label-md text-label-md text-primary">Security Protocol</span>
                    <span className="text-on-surface-variant text-[12px]">2 hours ago</span>
                  </div>
                  <p className="text-on-surface-variant">
                    Three failed login attempts detected from IP{" "}
                    <span className="text-on-surface font-medium">192.168.1.45</span>. Access
                    restricted.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ─── Sidebar Insights ─── */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Insight of the Day card */}
            <div className="bg-primary text-on-primary p-8 rounded-xl cloud-shadow">
              <h4 className="font-headline-md text-headline-md mb-4 leading-tight">
                Insight of the Day
              </h4>
              <p className="text-on-primary-container mb-6 opacity-90">
                Workspace productivity is up by 15% across all departments
                following the latest UI streamlining. Your users value the
                quiet design.
              </p>
              {/* Button — no handler */}
              <button className="bg-surface-container-lowest text-primary px-6 py-2 rounded-full font-label-md text-label-md hover:bg-on-primary transition-all">
                View Analytics
              </button>
            </div>

            {/* Server distribution */}
            <div className="bg-surface-container p-8 rounded-xl">
              <h4 className="font-label-md text-label-md text-primary mb-6">
                Server Distribution
              </h4>
              <div className="space-y-6">
                {/* US-East-1 */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[13px] font-label-md">
                    <span className="text-on-surface">US-East-1</span>
                    <span className="text-on-surface-variant">65% load</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "65%" }} />
                  </div>
                </div>

                {/* EU-Central-1 */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[13px] font-label-md">
                    <span className="text-on-surface">EU-Central-1</span>
                    <span className="text-on-surface-variant">28% load</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "28%" }} />
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* ─── Floating bottom navigation bar ─── */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex justify-around items-center p-2 bg-surface-container/90 backdrop-blur-lg w-[calc(100%-48px)] max-w-lg rounded-full shadow-[0_30px_60px_rgba(81,96,81,0.12)]">
        <a
          href="#"
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-6 py-2 transition-colors duration-300"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="font-label-md text-[12px] mt-1">Home</span>
        </a>
        <a
          href="#"
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-6 py-2 transition-colors duration-300"
        >
          <span className="material-symbols-outlined">checklist</span>
          <span className="font-label-md text-[12px] mt-1">Tasks</span>
        </a>
        <a
          href="#"
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary px-6 py-2 transition-colors duration-300"
        >
          <span className="material-symbols-outlined">analytics</span>
          <span className="font-label-md text-[12px] mt-1">Insights</span>
        </a>
        {/* Active: Admin */}
        <a
          href="#"
          className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-6 py-2 scale-90 duration-200 ease-out"
        >
          <span className="material-symbols-outlined">admin_panel_settings</span>
          <span className="font-label-md text-[12px] mt-1">Admin</span>
        </a>
      </footer>
    </div>
  );
}
