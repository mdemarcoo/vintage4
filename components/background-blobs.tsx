'use client';

export function BackgroundBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient — light mode */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background:
            'linear-gradient(180deg, hsl(0 0% 97%) 0%, hsl(0 0% 94%) 50%, hsl(0 0% 96%) 100%)',
        }}
      />

      {/* Base gradient — dark mode */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background:
            'linear-gradient(180deg, hsl(0 0% 4%) 0%, hsl(0 0% 6%) 50%, hsl(0 0% 3.5%) 100%)',
        }}
      />

      {/* Blur blob top-left — light */}
      <div
        className="absolute -left-32 -top-32 h-[36rem] w-[36rem] rounded-full opacity-60 blur-[140px] dark:hidden"
        style={{
          background:
            'radial-gradient(circle, hsl(0 0% 82%) 0%, transparent 70%)',
        }}
      />

      {/* Blur blob top-left — dark */}
      <div
        className="absolute -left-32 -top-32 h-[36rem] w-[36rem] rounded-full opacity-30 blur-[140px] hidden dark:block"
        style={{
          background:
            'radial-gradient(circle, hsl(0 0% 20%) 0%, transparent 70%)',
        }}
      />

      {/* Blur blob mid-right — light */}
      <div
        className="absolute -right-40 top-[40%] h-[32rem] w-[32rem] rounded-full opacity-40 blur-[140px] dark:hidden"
        style={{
          background:
            'radial-gradient(circle, hsl(0 0% 78%) 0%, transparent 70%)',
        }}
      />

      {/* Blur blob mid-right — dark */}
      <div
        className="absolute -right-40 top-[40%] h-[32rem] w-[32rem] rounded-full opacity-20 blur-[140px] hidden dark:block"
        style={{
          background:
            'radial-gradient(circle, hsl(0 0% 16%) 0%, transparent 70%)',
        }}
      />

      {/* Blur blob bottom-left — light */}
      <div
        className="absolute -bottom-40 left-[20%] h-[28rem] w-[28rem] rounded-full opacity-25 blur-[150px] dark:hidden"
        style={{
          background:
            'radial-gradient(circle, hsl(0 0% 65%) 0%, transparent 70%)',
        }}
      />

      {/* Blur blob bottom-left — dark */}
      <div
        className="absolute -bottom-40 left-[20%] h-[28rem] w-[28rem] rounded-full opacity-15 blur-[150px] hidden dark:block"
        style={{
          background:
            'radial-gradient(circle, hsl(0 0% 14%) 0%, transparent 70%)',
        }}
      />

      {/* Subtle grain texture */}
      <div className="absolute inset-0 grain opacity-[0.015] dark:opacity-[0.03]" />
    </div>
  );
}
