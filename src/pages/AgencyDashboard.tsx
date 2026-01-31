

const AgencyDashboard = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased selection:bg-primary selection:text-black min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-hidden mx-auto max-w-md bg-background-light dark:bg-background-dark shadow-2xl">
        {/* Top App Bar */}
        <header className="flex items-center justify-between p-6 pb-2 bg-transparent z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 border border-white/10" data-alt="User profile avatar showing a stylized fashion silhouette" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZ4IuFuOi6bPgsEgMh96_7-pEar7wEjYTcBiORECKSD824l8WD7juEffxZtgtOGzolP3eCvI-HfrfrA_dQ6SeJYQ9BGa6LwgAxTWwAr1Awt2GMwRQARTYPVQCD5txEDMptPsSmCB8zHa8UOk0SmRDFyTa4s597wk0bbVbViEGQI61JSqTgXEyEq3EANA18_ro5D4sGg5JZjW5AJ6d9iEKb6dyUeWB6FGVqvsCEG1uE5dHWHrhd-Dk3zq1W5cz6RiPm1GcqRahOXeI")'}}>
              </div>
              <div className="absolute bottom-0 right-0 size-2.5 bg-green-500 rounded-full border border-[#121212]"></div>
            </div>
            <div>
              <h1 className="text-white text-lg font-bold leading-tight">Agency Revenue</h1>
              <p className="text-white/50 text-xs font-medium">LuxAura Admin</p>
            </div>
          </div>
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-white/5 transition-colors text-white relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-primary rounded-full"></span>
          </button>
        </header>
        {/* Main Content Scroll Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24">
          {/* Global Earnings Hero Card */}
          <div className="mt-4 w-full rounded-xl bg-gradient-to-br from-surface-dark to-[#161616] border border-white/5 p-6 shadow-lg relative overflow-hidden group">
            {/* Decorative background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 flex flex-col gap-1">
              <p className="text-white/60 text-sm font-medium uppercase tracking-wider">Total Global Earnings</p>
              <h2 className="text-primary text-4xl font-extrabold tracking-tight mt-2">$84,392.00</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-green-400 text-sm font-bold flex items-center">
                  <span className="material-symbols-outlined text-sm mr-0.5">trending_up</span>
                  +12%
                </span>
                <span className="text-white/40 text-xs">vs last month</span>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
              <div>
                <p className="text-white text-lg font-bold">452</p>
                <p className="text-white/50 text-xs">Active Agencies</p>
              </div>
              <div>
                <p className="text-white text-lg font-bold">1,204</p>
                <p className="text-white/50 text-xs">Subscribers</p>
              </div>
              <div className="h-8 w-px bg-white/10"></div>
              <button className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold hover:bg-primary/20 transition">
                View Report
              </button>
            </div>
          </div>
          {/* Analytics Overview Header */}
          <div className="mt-8 mb-4 flex items-center justify-between">
            <h3 className="text-white text-xl font-bold tracking-tight">Analytics Overview</h3>
            <button className="text-primary text-sm font-medium hover:text-primary/80">Export</button>
          </div>
          {/* 1. Credit Consumption Card */}
          <div className="rounded-xl bg-surface-dark border border-white/5 p-5 mb-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-white font-bold text-base">Credit Consumption</p>
                <p className="text-white/40 text-xs">Standard vs 4K Print Usage</p>
              </div>
              <span className="material-symbols-outlined text-white/20">pie_chart</span>
            </div>
            <div className="flex items-center gap-6">
              {/* Donut Chart Representation */}
              <div className="relative size-24 shrink-0">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path className="text-white/10" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                  {/* 4K Print Segment (85%) */}
                  <path className="text-primary drop-shadow-[0_0_8px_rgba(242,185,13,0.3)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="85, 100" strokeWidth="3"></path>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-white font-bold text-sm">85%</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(242,185,13,0.5)]"></span>
                    <span className="text-white text-sm">4K Print</span>
                  </div>
                  <span className="text-white font-bold text-sm">4,200</span>
                </div>
                <div className="w-full h-px bg-white/5"></div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-white/20"></span>
                    <span className="text-white/60 text-sm">Standard</span>
                  </div>
                  <span className="text-white/60 font-medium text-sm">840</span>
                </div>
              </div>
            </div>
          </div>
          {/* 2. Top Booking Models Card */}
          <div className="rounded-xl bg-surface-dark border border-white/5 p-5 mb-4">
            <div className="flex justify-between items-end mb-5">
              <div>
                <p className="text-white font-bold text-base">Top Booking Models</p>
                <p className="text-white/40 text-xs">Ranking by popularity</p>
              </div>
              <button className="text-xs text-primary font-bold bg-primary/10 px-2 py-1 rounded">Top 20</button>
            </div>
            <div className="flex flex-col gap-4">
              {/* Item 1 */}
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center text-primary font-bold text-sm w-4">1</div>
                <div className="relative size-10 rounded-full overflow-hidden bg-white/10">
                  <img className="object-cover w-full h-full" data-alt="Portrait of top model Anika" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqNidO6AZ76EGpG91GB-6AOzA5BDdAHGIh6pwVyvZDDmNFR3dcZqQuNxIn8bf2arp8EzOzwP6SKlgJe6UXiaontfpIingzh0XhDqM-7dQ-3s8j-TCZ_3g0LGJtBO2ahT6I1PYUdBMXOWfQTq_U7ro6xWO8GPuSu1gN4nQnwj1bRyuD9GWSJvWg8wyHA1aYo3GPDcfVuEbdIRLVgBE-UDOYzpXNw_9YHSGLvP3I8qSmmAYUQ33alzkzLba6P3YOM1YgnMHGYSgAKFM"/>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-bold">Anika V.</p>
                  <p className="text-white/40 text-xs">Virtual ID: #9921</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm font-bold">$5,240</p>
                  <p className="text-green-400 text-[10px]">+18%</p>
                </div>
              </div>
              <div className="w-full h-px bg-white/5"></div>
              {/* Item 2 */}
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center text-white/50 font-bold text-sm w-4">2</div>
                <div className="relative size-10 rounded-full overflow-hidden bg-white/10">
                  <img className="object-cover w-full h-full" data-alt="Portrait of top model Marcus" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdAOf6v8Znql6QGwpiEMOrxVOiStriwiBSdpGBiF5yVK036ZMaG91amxdbDQk9Q-yiKamYwfduQy7Q9UgH7Xfw96tj11Xy44FE8pnQeKH7HqM-ZYe7u5Tfaz68y2JXJY9OEFAkJdwD9PYEUJAttOAghNoHr-IvCRkDEg4iYo7Mo8xS-OjmjxN5PpP1c1S-_wnAj9eHOjUSC3EvgySEftp-BDWb_HG6n4UCfYBNJ2O6AB80Hjycrdl2WCS_PXeM_zwR0x7HvTuuRj8"/>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-bold">Marcus L.</p>
                  <p className="text-white/40 text-xs">Virtual ID: #1024</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm font-bold">$3,100</p>
                  <p className="text-green-400 text-[10px]">+5%</p>
                </div>
              </div>
              <div className="w-full h-px bg-white/5"></div>
              {/* Item 3 */}
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center text-white/50 font-bold text-sm w-4">3</div>
                <div className="relative size-10 rounded-full overflow-hidden bg-white/10">
                  <img className="object-cover w-full h-full" data-alt="Portrait of top model Elena" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEo4dA2c9H8cSDMu54X2rfBuqeUeF81_6-3CWc2ZaqCHxGLJ4e7cwfnf_eaXAPCy9UYMFowAYVfKJi9_mTYLXXNtEzCE7CI5Z4Mmhpxlb_V7GEA5pos-zbTZOeRICNyLMZfjKg5FvDj87rTZmQXvDv6zHfPA7H946MLwgj7XMMk8XkxOqw1Vg_fTaSm3ApGNgYWGVg7W1vsZcSccBFJBDc0kKGZkQ7uK-WdKd4BVtfQoyp8jitHblTcZZu-koVjGG0O_taKmVFehw"/>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-bold">Elena R.</p>
                  <p className="text-white/40 text-xs">Virtual ID: #8832</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm font-bold">$2,850</p>
                  <p className="text-white/40 text-[10px]">=0%</p>
                </div>
              </div>
            </div>
          </div>
          {/* 3. Artistry Trends Card */}
          <div className="rounded-xl bg-surface-dark border border-white/5 p-5 mb-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-white font-bold text-base">Artistry Trends</p>
                <p className="text-white/40 text-xs">Category Usage</p>
              </div>
              <div className="flex gap-2 text-white/20">
                <span className="material-symbols-outlined text-sm">bar_chart</span>
              </div>
            </div>
            <div className="flex items-end justify-between h-32 gap-4">
              {/* Bar 1 */}
              <div className="flex-1 flex flex-col items-center justify-end h-full gap-2 group cursor-pointer">
                <span className="text-white/60 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">25%</span>
                <div className="w-full bg-surface-highlight rounded-t-sm relative h-1/4 group-hover:bg-surface-highlight/80 transition-all"></div>
                <span className="text-white/40 text-[10px] font-medium uppercase tracking-wide">Barber</span>
              </div>
              {/* Bar 2 */}
              <div className="flex-1 flex flex-col items-center justify-end h-full gap-2 group cursor-pointer">
                <span className="text-white/60 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">35%</span>
                <div className="w-full bg-surface-highlight rounded-t-sm relative h-[35%] group-hover:bg-surface-highlight/80 transition-all"></div>
                <span className="text-white/40 text-[10px] font-medium uppercase tracking-wide">Stylist</span>
              </div>
              {/* Bar 3 (Active) */}
              <div className="flex-1 flex flex-col items-center justify-end h-full gap-2 group cursor-pointer">
                <span className="text-primary text-xs font-bold">40%</span>
                <div className="w-full bg-primary rounded-t-sm relative h-[40%] shadow-[0_0_15px_rgba(242,185,13,0.3)]"></div>
                <span className="text-primary text-[10px] font-bold uppercase tracking-wide">Designer</span>
              </div>
            </div>
          </div>
          {/* Admin Payouts Footer Section */}
          <div className="bg-gradient-to-b from-surface-dark to-[#101010] border-t border-white/5 -mx-4 px-6 pt-6 pb-2 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-white text-base font-bold">Admin Payouts</h4>
                <p className="text-white/50 text-xs">Next payout: Oct 1st</p>
              </div>
              <span className="px-2 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider rounded">Available</span>
            </div>
            <div className="flex gap-4 mb-4">
              <div className="flex-1 bg-black/20 rounded-lg p-3 border border-white/5 flex items-center gap-3">
                <div className="size-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                  <span className="material-symbols-outlined text-sm">history</span>
                </div>
                <div>
                  <p className="text-white text-xs font-bold">Recent</p>
                  <p className="text-white/40 text-[10px]">$12k • Sep 1</p>
                </div>
              </div>
            </div>
            <button className="w-full h-12 bg-primary hover:bg-primary/90 text-black text-sm font-bold uppercase tracking-wide rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">payments</span>
              Process Payout
            </button>
            <div className="h-6"></div> {/* Spacer for bottom nav clearance */}
          </div>
        </main>
        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 w-full bg-[#121212]/90 backdrop-blur-md border-t border-white/5 px-6 h-20 flex items-start justify-between pt-4 pb-6 z-50">
          <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary relative">
            <span className="material-symbols-outlined">insights</span>
            <span className="text-[10px] font-bold">Revenue</span>
            <span className="absolute -top-2 size-1 rounded-full bg-primary"></span>
          </button>
          <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors">
            <span className="material-symbols-outlined">people</span>
            <span className="text-[10px] font-medium">Models</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default AgencyDashboard;
