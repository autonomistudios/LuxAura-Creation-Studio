const NotFound = () => {
    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center p-6">
            <h1 className="text-9xl font-bold text-primary opacity-20 select-none">404</h1>
            <h2 className="text-3xl font-light text-white mt-4 tracking-widest uppercase">Void Detected</h2>
            <p className="text-gray-500 mt-4 max-w-md">
                The timeline you are looking for has not been rendered. It may have been deleted or never existed.
            </p>
            <a href="/" className="mt-8 px-8 py-3 border border-primary/50 text-primary hover:bg-primary hover:text-black transition-all rounded uppercase tracking-widest text-xs font-bold">
                Return to Origin
            </a>
        </div>
    );
};

export default NotFound;
