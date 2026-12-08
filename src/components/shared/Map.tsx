'use client';

const Map = () => {
  return (
    <div className="bg-background-2 dark:bg-background-8 flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
      <div className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-full">
        <span className="ns-shape-35 text-[28px]" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <p className="text-heading-6 text-secondary dark:text-accent font-medium">Vellore Media</p>
        <p className="text-tagline-1 text-secondary/70 dark:text-accent/70">
          Vellore, Tamil Nadu, India
        </p>
      </div>
    </div>
  );
};

export default Map;
