interface NotFoundProps {
  onReset?: () => void;
}

export function NotFound({ onReset }: NotFoundProps) {
  const handleGoHome = () => {
    if (onReset) {
      onReset();
    } else {
      const baseUrl = window.location.origin + '/SomilPortfolio/';
      window.location.href = baseUrl;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12 text-center">
      <div className="max-w-md w-full p-8 sm:p-10 rounded-3xl bg-card border border-border work-frame-shadow">
        <div className="font-headline text-7xl sm:text-8xl font-extrabold tracking-tighter text-foreground mb-2 select-none">
          404
        </div>
        <h1 className="font-headline text-2xl font-bold text-foreground mb-3 tracking-tight">
          Page Not Found
        </h1>
        <p className="font-body text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <button
          onClick={handleGoHome}
          className="inline-flex items-center justify-center px-7 py-3 bg-primary text-primary-foreground rounded-full font-headline font-semibold text-xs sm:text-sm hover:opacity-90 transition-all cursor-pointer shadow-sm"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
