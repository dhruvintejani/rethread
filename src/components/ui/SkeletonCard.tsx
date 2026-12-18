export const SkeletonCard: React.FC = () => (
  <div className="animate-pulse">
    <div className="aspect-[3/4] bg-stone-200 mb-3" />
    <div className="h-2.5 bg-stone-200 rounded w-1/3 mb-2" />
    <div className="h-3 bg-stone-200 rounded w-2/3 mb-2" />
    <div className="h-3 bg-stone-200 rounded w-1/4" />
  </div>
);

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 8 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);
