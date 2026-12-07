export default function Marquee({ children, reverse = false, speed = 30, className = "" }) {
  return (
    <div className={`mq ${className}`}>
      <div className={`mq-track ${reverse ? "rev" : ""}`} style={{ animationDuration: `${speed}s` }}>
        {children}{children}{children}{children}
      </div>
    </div>
  );
}
