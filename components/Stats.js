export default function Stats({ items }) {
  return (
    <dl className="grid grid-cols-3 gap-3 sm:gap-4">
      {items.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse justify-end rounded-2xl border border-line bg-card px-2 py-5 text-center sm:p-6"><dt className="mt-1 text-sm leading-snug text-soft">{label}</dt><dd className="font-display text-3xl font-extrabold text-primary sm:text-4xl">{value}</dd></div>
      ))}
    </dl>
  );
}
