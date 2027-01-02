export const AnimatedBorderButton = ({ children }) => {
  return (
    <button
      className="relative bg-transparent border border-border 
        text-foreground hover:border-primary/50 transition-all 
        duration-1000 focus:outline-none focus-visible:ring-2 
        focus-visible:ring-primary focus-visible:ring-offset-2 
        disabled:opacity-50 disabled:cursor-not-allowed group 
        px-8 py-4 font-medium rounded-full overflow-visible 
        animated-border w-50 h-10 text-sm flex items-center"
    >
      {/* Animated SVG Border */}
      <svg
        className="absolute -inset-[1px] w-[calc(100%+2px)] h-[calc(100%+2px)] pointer-events-none download-cv-border"
        viewBox="0 0 176 40"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        <path
          d="M 20,1 A 19,19 0 0 0 1,20 L 1,20 A 19,19 0 0 0 20,39 L 156,39 A 19,19 0 0 0 175,20 L 175,20 A 19,19 0 0 0 156,1 Z"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2"
          strokeDasharray="400 550"
          strokeDashoffset="400"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animated-border-path"
        />
      </svg>
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};