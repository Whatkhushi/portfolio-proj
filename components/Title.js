export default function Title({ children, className = "mb-8 sm:mb-12" }) {
  return (
    <div className={`text-center font-display text-4xl sm:text-5xl md:text-6xl ${className}`}>
      <h2 className="title">{children}<i /></h2>
    </div>
  );
}
