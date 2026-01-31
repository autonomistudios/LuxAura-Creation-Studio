import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInAnonymously } from 'firebase/auth';
import { seedUserData } from '../lib/onboarding/seedUser';
import { motion, AnimatePresence } from 'framer-motion';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { BRAND_ASSETS } from '../config/assets';
import { BrandScanner } from '../components/onboarding/BrandScanner';
import { StylePreference } from '../components/onboarding/StylePreference';
import { BrandIdentityInput } from '../components/onboarding/BrandIdentityInput';

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [brandData, setBrandData] = useState({ brandName: '', websiteUrl: '' });
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const nextStep = () => setStep(prev => prev + 1);

  const handleBrandIdentitySubmit = (data: { brandName: string; websiteUrl: string }) => {
    setBrandData(data);
    nextStep();
  };

  const handleStyleSelect = async (styleId: string) => {
    try {
      const user = auth.currentUser;
      if (!user) {
        console.error("No authenticated user found");
        return;
      }

      // Save Brand DNA to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        brandName: brandData.brandName,
        websiteUrl: brandData.websiteUrl,
        aesthetic: styleId,
        onboardingCompleted: true,
        updatedAt: serverTimestamp()
      }, { merge: true });

      // Seed initial dashboard data
      await seedUserData(user.uid);

      navigate('/dashboard');
    } catch (error) {
      console.error("Error saving brand DNA:", error);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-[480px] mx-auto shadow-2xl bg-background-dark">
        {/* Header Image Steps 0 only */}
        {step === 0 && (
          <div className="@container">
            <div className="@[480px]:px-4 @[480px]:py-3 pt-4 px-4">
              <div className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-between overflow-hidden rounded-xl min-h-[300px] relative" data-alt="High fashion portrait" style={{ backgroundImage: `url("${BRAND_ASSETS.onboarding.hero}")` }}>
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background-dark"></div>
                <div className="relative z-10 p-6 text-center mt-8">
                  <h1 className="text-primary text-5xl font-extralight tracking-[0.2em] drop-shadow-lg">LuxAura</h1>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                {/* Tagline */}
                <div className="px-6 pt-2 pb-4 text-center">
                  <h2 className="text-white tracking-widest text-lg font-medium leading-tight opacity-90">PIXEL-PERFECT BEAUTY &amp; FASHION AI</h2>
                </div>
                {/* Form Header */}
                <div className="px-6 pb-4 pt-2 text-center">
                  <h3 className="text-text-gold tracking-wide text-2xl font-light leading-tight">Create Your Account</h3>
                  <p className="text-white/40 text-sm mt-2 font-light">Join the exclusive circle of creators</p>
                </div>
                {/* Mock Form Fields for Visuals */}
                <div className="flex flex-col gap-5 px-6 pb-6">
                  <label className="flex flex-col flex-1 group">
                    <div className="flex w-full flex-1 items-stretch rounded-full overflow-hidden border border-input-border bg-input-bg transition-colors focus-within:border-primary/50 focus-within:bg-input-bg/80 hover:border-primary/30">
                      <input className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-text-gold/50 px-6 text-base font-normal leading-normal" placeholder="Email Address" type="email" />
                    </div>
                  </label>
                  <label className="flex flex-col flex-1 group">
                    <div className="flex w-full flex-1 items-stretch rounded-full overflow-hidden border border-input-border bg-input-bg transition-colors focus-within:border-primary/50 focus-within:bg-input-bg/80 hover:border-primary/30">
                      <input className="flex w-full min-w-0 flex-1 resize-none bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-text-gold/50 px-6 text-base font-normal leading-normal" placeholder="Password" type="password" />
                    </div>
                  </label>
                </div>
                <div className="px-6 pb-8 mt-auto flex flex-col gap-4">
                  <button
                    onClick={async () => {
                      if (auth.currentUser) {
                        console.log("User already authenticated, skipping handshake");
                        nextStep();
                        return;
                      }

                      setIsAuthenticating(true);
                      try {
                        await signInAnonymously(auth);
                        nextStep();
                      } catch (e) {
                        console.error("Auth failed", e);
                      } finally {
                        setIsAuthenticating(false);
                      }
                    }}
                    disabled={isAuthenticating}
                    className="relative z-20 w-full h-14 rounded-full bg-primary hover:bg-[#d9a50b] text-background-dark font-bold text-lg tracking-wide transition-all transform active:scale-[0.98] shadow-[0_0_20px_rgba(242,185,13,0.3)] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                  >
                    {isAuthenticating ? (
                      <span>Authenticating...</span>
                    ) : (
                      <>
                        Start Calibration
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 h-full"
              >
                <BrandIdentityInput onComplete={handleBrandIdentitySubmit} />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 h-full"
              >
                <BrandScanner
                  onComplete={nextStep}
                  brandName={brandData.brandName}
                  websiteUrl={brandData.websiteUrl}
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 relative z-20"
              >
                <StylePreference onSelect={handleStyleSelect} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
