
const Studio = () => {
  return (
    <div className="bg-background-deep font-display text-white antialiased h-screen overflow-hidden relative">
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
        <button className="flex size-10 items-center justify-center rounded-full bg-black/40 border border-white/10 text-white hover:bg-black/60 transition-colors">
          <span className="material-symbols-outlined" style={{fontSize: '22px'}}>close</span>
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-[10px] tracking-[0.2em] uppercase text-primary font-bold">Anti-gravity Studio</h1>
          <span className="text-sm font-medium tracking-tight">Astra-09 <span className="text-xs opacity-50 font-normal">RT-Render</span></span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-primary/10 border border-primary/20 px-2 py-1 rounded-full">
            <div className="size-1.5 rounded-full bg-primary animate-pulse"></div>
            <span className="text-[10px] font-bold text-primary">LIVE</span>
          </div>
        </div>
      </header>
      <main className="relative h-full w-full bg-black overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-center bg-cover bg-no-repeat opacity-90 scale-105" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBTSvhQ8TIx8QVwFtP_KDckk0s9i4wUq_fXrCJDtW4teCPgk_N88HIPs8nkVflTvOq5V-6q1Jkha1P_LEW0XhxE1Nt-0rfIQf_rC7uKPHYzQHCo8fBH5XnYBO0U_Hm1fVh164yUA_7pWQMtuvsMlZava_y9EXvVFj6rcvySL83PY6XismlrpOWTd0Ab6-mnagWsDQLixOm8OF6UxThWzjTuKQQfQkgc4ois9eIHlw9851nK_dI1w3ZUCZdesQ5nvhLF15OBrfQQxI8")'}}>
            <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-transparent to-background-deep/40"></div>
          </div>
        </div>
        <div className="absolute inset-0 z-10 p-4 pointer-events-none flex flex-col justify-end gap-4 pb-12">
          <div className="flex items-end justify-between w-full gap-4">
            <aside className="bg-studio-panel backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-44 pointer-events-auto flex flex-col gap-5">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary" style={{fontSize: '18px'}}>science</span>
                <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-60">Physics</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-medium text-white/70">Zero-G</span>
                  <button aria-checked="true" className="relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors bg-primary shadow-[0_0_15px_rgba(242,185,13,0.3)]" role="switch">
                    <span className="translate-x-4 pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white transition duration-200"></span>
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-white/70 uppercase tracking-tighter">Wind Velocity</span>
                    <span className="text-primary font-mono">4.2m/s</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[40%]"></div>
                  </div>
                </div>
              </div>
            </aside>
            <aside className="bg-studio-panel backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-52 pointer-events-auto flex flex-col h-48">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary" style={{fontSize: '18px'}}>terminal</span>
                <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-60">Engine Log</h3>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar font-mono text-[9px] space-y-2 text-white/40">
                <div className="flex gap-2">
                  <span className="text-primary/60">[0.00ms]</span>
                  <span>Mesh Mapping locked.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-primary/60">[0.02ms]</span>
                  <span className="text-white/80">Vertex shift: +1.2mm</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-primary/60">[0.04ms]</span>
                  <span>Applying Zero-G vector.</span>
                </div>
                <div className="flex gap-2 text-primary/90">
                  <span>&gt;</span>
                  <span className="animate-pulse">Rendering Astra-09...</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-primary/60">[0.07ms]</span>
                  <span>Cloth collision synced.</span>
                </div>
              </div>
            </aside>
          </div>
          <div className="flex items-center justify-between bg-studio-panel backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3 pointer-events-auto">
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest opacity-40">Orchestration</span>
                <span className="text-xs font-bold text-white">Empire Tier v2.4</span>
              </div>
              <div className="h-6 w-px bg-white/10"></div>
              <div className="flex flex-col text-primary">
                <span className="text-[9px] uppercase tracking-widest opacity-60">Latency</span>
                <span className="text-xs font-bold">0.02ms</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="size-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/80 active:bg-white/20 hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">videocam</span>
              </button>
              <button className="size-10 flex items-center justify-center rounded-xl bg-primary text-black shadow-[0_0_15px_rgba(242,185,13,0.3)] font-bold hover:bg-primary-hover transition-colors">
                <span className="material-symbols-outlined">photo_camera</span>
              </button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
      </main>
      <div className="fixed bottom-0 left-0 right-0 h-8 bg-black pointer-events-none">
        <div className="mx-auto mt-4 h-1 w-32 rounded-full bg-white/20"></div>
      </div>
    </div>
  );
};

export default Studio;
