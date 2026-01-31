import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const CallToAction = () => {
    const { loginWithGoogle, user } = useAuth();
    const navigate = useNavigate();

    const handleJoin = async () => {
        if (user) {
            navigate('/dashboard');
            return;
        }
        await loginWithGoogle();
        navigate('/dashboard');
    };

    return (
        <section className="relative py-32 px-6 overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-20" data-alt="Abstract golden glow gradient background" style={{ backgroundImage: 'radial-gradient(circle at center, #f2b90d 0%, transparent 70%)' }}></div>
            <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col gap-8">
                <h2 className="text-4xl md:text-6xl font-light text-gray-900 dark:text-white tracking-tight">
                    Ascend to the <span className="font-bold italic">Elite</span>
                </h2>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 font-light max-w-2xl mx-auto">
                    Join the exclusive circle of digital artistry and redefine the boundaries of beauty.
                </p>
                <div className="flex justify-center pt-4">
                    <button
                        onClick={handleJoin}
                        className="flex items-center justify-center h-14 px-10 bg-primary text-background-dark hover:bg-white hover:text-black transition-all duration-300 rounded-md shadow-[0_0_20px_rgba(242,185,13,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] cursor-pointer"
                    >
                        <span className="text-base font-bold tracking-[0.1em] uppercase">Join the Elite</span>
                    </button>
                </div>
            </div>
        </section>
    );
};
