
const Onboarding = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-[480px] mx-auto shadow-2xl">
        {/* Header Image & Logo Section */}
        <div className="@container">
          <div className="@[480px]:px-4 @[480px]:py-3 pt-4 px-4">
            <div className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-between overflow-hidden rounded-xl min-h-[300px] relative" data-alt="High fashion portrait of a model with artistic golden lighting effects" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAsxlSsKPNfB9WOPVb963PaNv36iZquE5bMHmdakOOOM2njcUmkR8N39p-qF7ud17AMWIW0wiWME3jjAbwzUhosm3OusT3lAlsbL9yA_RRyl7EyF9gNKfYpBm85QUxeE6hHfwJONafruOriiQvFN7i4zLlrdECytqICvoiA4HnVkTneutNVFBs6kSKtfj-0mXnLkffV7aYTDMo4p63X5SaDYjbVUCxnwk937z1px4Dlc_k-G8ME38FyXSOGjArf7HJvRe9Odmr02r8")'}}>
              {/* Gradient Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background-dark"></div>
              {/* Logo Area */}
              <div className="relative z-10 p-6 text-center mt-8">
                <h1 className="text-primary text-5xl font-extralight tracking-[0.2em] drop-shadow-lg">LuxAura</h1>
              </div>
            </div>
          </div>
        </div>
        {/* Tagline */}
        <div className="px-6 pt-2 pb-4 text-center">
          <h2 className="text-white tracking-widest text-lg font-medium leading-tight opacity-90">PIXEL-PERFECT BEAUTY &amp; FASHION AI</h2>
        </div>
        {/* Form Header */}
        <div className="px-6 pb-4 pt-2 text-center">
          <h3 className="text-text-gold tracking-wide text-2xl font-light leading-tight">Create Your Account</h3>
          <p className="text-white/40 text-sm mt-2 font-light">Join the exclusive circle of creators</p>
        </div>
        {/* Form Fields */}
        <div className="flex flex-col gap-5 px-6 pb-6">
          {/* Email Field */}
          <label className="flex flex-col flex-1 group">
            <div className="flex w-full flex-1 items-stretch rounded-full overflow-hidden border border-input-border bg-input-bg transition-colors focus-within:border-primary/50 focus-within:bg-input-bg/80 hover:border-primary/30">
              <input className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-text-gold/50 px-6 text-base font-normal leading-normal" placeholder="Email Address" type="email"/>
              <div className="text-primary flex items-center justify-center pr-6">
                <span className="material-symbols-outlined">mail</span>
              </div>
            </div>
          </label>
          {/* Password Field */}
          <label className="flex flex-col flex-1 group">
            <div className="flex w-full flex-1 items-stretch rounded-full overflow-hidden border border-input-border bg-input-bg transition-colors focus-within:border-primary/50 focus-within:bg-input-bg/80 hover:border-primary/30">
              <input className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-text-gold/50 px-6 text-base font-normal leading-normal" placeholder="Password" type="password"/>
              <div className="text-primary flex items-center justify-center pr-6 cursor-pointer hover:text-white transition-colors">
                <span className="material-symbols-outlined">visibility</span>
              </div>
            </div>
          </label>
          {/* Specialization Field (Select simulated) */}
          <label className="flex flex-col flex-1 group">
            <div className="flex w-full flex-1 items-stretch rounded-full overflow-hidden border border-input-border bg-input-bg transition-colors focus-within:border-primary/50 focus-within:bg-input-bg/80 hover:border-primary/30 relative">
              <select className="flex w-full min-w-0 flex-1 appearance-none bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-14 px-6 text-base font-normal leading-normal cursor-pointer z-10" defaultValue="">
                <option className="text-gray-500" disabled value="">Professional Specialization</option>
                <option className="bg-background-dark" value="photographer">Photographer</option>
                <option className="bg-background-dark" value="stylist">Fashion Stylist</option>
                <option className="bg-background-dark" value="model">Model</option>
                <option className="bg-background-dark" value="agency">Agency Representative</option>
              </select>
              {/* Custom Arrow Icon */}
              <div className="text-primary flex items-center justify-center pr-6 absolute right-0 top-0 h-full pointer-events-none">
                <span className="material-symbols-outlined">work</span>
              </div>
            </div>
          </label>
        </div>
        {/* Action Buttons */}
        <div className="px-6 pb-8 mt-auto flex flex-col gap-4">
          <button className="w-full h-14 rounded-full bg-primary hover:bg-[#d9a50b] text-background-dark font-bold text-lg tracking-wide transition-all transform active:scale-[0.98] shadow-[0_0_20px_rgba(242,185,13,0.3)] flex items-center justify-center gap-2">
            Continue to Secure Payment
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
          <button className="w-full text-center py-2 text-text-gold hover:text-white text-sm font-medium transition-colors tracking-wide">
            Already have an account? <span className="text-primary underline underline-offset-4">Log In</span>
          </button>
        </div>
        {/* Bottom Spacer/Safe Area */}
        <div className="h-4"></div>
      </div>
    </div>
  );
};

export default Onboarding;
