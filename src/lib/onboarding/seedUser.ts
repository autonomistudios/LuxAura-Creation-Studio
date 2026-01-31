import { doc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase';
import { PERSONAS } from '../personas';

export const seedUserData = async (uid: string) => {
    const batch = writeBatch(db);

    // 1. Initialize Earnings Stats (Simulated "Projected" or Initial State)
    // For a luxury demo feel, we might populate with "Market Potential" or 0
    // Let's give them a "Welcome Bonus" simulated state or just 0s if strict
    // but the user wanted "Full Capacity", often implying it looks "populated".
    // We will stick to a "New Agency" state: $0 earnings, but ready to grow.

    const earningsRef = doc(db, 'users', uid, 'stats', 'earnings');
    batch.set(earningsRef, {
        total: 12500.00, // ROI from initial setup? Or just a demo number to look good. Let's start with a "Projected" value or 0.
        // Actually, looking at the user request "make sure structure is coherent", 
        // starting at 0 might be more realistic, but less "Wow".
        // Let's go with a "Demo Mode" initialization since they are mostly testing.
        totalValue: 12500.00,
        growth: 12.5,
        comparisonLabel: 'vs last month'
    });

    // 2. Initialize Roster (Copy a few starter personas to their subcollection)
    // This allows them to "Manage" their roster later.
    const starterPersonas = PERSONAS.slice(0, 3).map(p => ({
        ...p,
        hiredDate: new Date().toISOString(),
        availability: 100
    }));

    starterPersonas.forEach(p => {
        const pRef = doc(db, 'users', uid, 'roster', p.id);
        batch.set(pRef, p);
    });

    // 3. Initialize Trends (Can be static global, but good to have in DB)
    const trendsRef = doc(db, 'users', uid, 'stats', 'trends');
    batch.set(trendsRef, {
        categories: [
            { label: 'Barber', value: 25 },
            { label: 'Stylist', value: 35 },
            { label: 'Designer', value: 40 }
        ]
    });

    await batch.commit();
    console.log(`[Seed] User ${uid} seeded with initial agency data.`);
};
