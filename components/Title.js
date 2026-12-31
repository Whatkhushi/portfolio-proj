export default function Title({ children, className = "mb-8 sm:mb-12" }) {
  return (
    <div className={`text-center text-4xl sm:text-5xl md:text-7xl xl:text-8xl ${className}`}>
      <h2 className="title"><i /><i /><i /><span>{children}</span></h2>
    </div>
  );
}
