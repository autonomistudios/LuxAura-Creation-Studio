import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const ProtectedLayout = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-black">
                <div className="flex flex-col items-center gap-4">
                    <div className="size-12 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
                    <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase animate-pulse">Authenticating Identity</p>
                </div>
            </div>
        );
    }

    if (!user) {
        // If not logged in, redirect to landing page
        return <Navigate to="/" replace />;
    }

    // If logged in, render the child route
    return <Outlet />;
};
