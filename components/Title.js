export default function Title({ children, as: Heading = "h2", className = "mb-8 sm:mb-12" }) {
  const size = Heading === "h1" ? "text-5xl md:text-7xl" : "text-4xl sm:text-5xl md:text-6xl";
  return (
    <div className={`text-center ${size} ${className}`}>
      <Heading className="title"><i /><i /><i /><span>{children}</span></Heading>
    </div>
  );
}
