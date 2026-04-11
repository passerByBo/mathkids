export function StarRating({ stars, total = 5 }: { stars: number; total?: number }) {
  return (
    <div className="text-7xl select-none">
      {'⭐'.repeat(Math.max(0, Math.min(total, stars)))}
      {'☆'.repeat(Math.max(0, total - stars))}
    </div>
  );
}
