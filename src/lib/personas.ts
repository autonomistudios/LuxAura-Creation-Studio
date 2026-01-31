
export interface Persona {
    id: string;
    name: string;
    specialism: 'Barber' | 'Designer' | 'Stylist' | 'Avant-Garde';
    tier: 'Standard' | 'Maison' | 'Empire';
    dnaHash: string; // "Fixed-DNA" identifier
    status: 'Available' | 'Booked' | 'Resting';
    availability: number; // 0-100%
    image?: string; // Placeholder for facial geometry/thumbnail
}

export const PERSONAS: Persona[] = Array.from({ length: 40 }, (_, i) => {
    const id = `aura-${(i + 1).toString().padStart(2, '0')}`;
    const tiers: ('Standard' | 'Maison' | 'Empire')[] = ['Standard', 'Maison', 'Empire'];
    const specs: ('Barber' | 'Designer' | 'Stylist' | 'Avant-Garde')[] = ['Barber', 'Designer', 'Stylist', 'Avant-Garde'];

    // Deterministic generation based on index to ensure "Fixed-DNA" feel for now
    const tierIndex = i % 3 === 0 ? 2 : (i % 2 === 0 ? 1 : 0); // Bias towards Empire/Maison

    return {
        id,
        name: `Aura ${i + 1}`,
        specialism: specs[i % 4],
        tier: tiers[tierIndex],
        dnaHash: `DNA-${id.toUpperCase()}-${Math.random().toString(36).substring(7).toUpperCase()}`,
        status: Math.random() > 0.3 ? 'Available' : 'Booked',
        availability: Math.floor(Math.random() * 40) + 60,
    };
});

export const getPersonaById = (id: string) => PERSONAS.find(p => p.id === id);
