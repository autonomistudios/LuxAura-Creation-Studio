
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { EarningsCard } from '../components/dashboard/EarningsCard';
import { AnalyticsOverview } from '../components/dashboard/AnalyticsOverview';
import { TopPersonas } from '../components/dashboard/TopPersonas';
import { RecentCreations } from '../components/dashboard/RecentCreations';
import { ArtistryTrends } from '../components/dashboard/ArtistryTrends';
import { PayoutsBumper } from '../components/dashboard/PayoutsBumper';
import { DailyMoodboard } from '../components/dashboard/DailyMoodboard';
import { BottomNavigation } from '../components/dashboard/BottomNavigation';

const AgencyDashboard = () => {
  const [brandName, setBrandName] = useState('Agency Revenue');

  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        try {
          const docSnap = await getDoc(docRef);
          if (docSnap.exists() && docSnap.data().brandName) {
            setBrandName(`${docSnap.data().brandName} HQ`);
          }
        } catch (err) {
          console.error("Failed to load profile:", err);
        }
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased selection:bg-primary selection:text-black min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-hidden mx-auto max-w-md bg-background-light dark:bg-background-dark shadow-2xl">

        <DashboardHeader title={brandName} />

        {/* Main Content Scroll Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24">
          <DailyMoodboard />
          <EarningsCard />
          <AnalyticsOverview />
          <TopPersonas />
          <RecentCreations />
          <ArtistryTrends />
          <PayoutsBumper />
        </main>

        <BottomNavigation />

      </div>
    </div>
  );
};

export default AgencyDashboard;
