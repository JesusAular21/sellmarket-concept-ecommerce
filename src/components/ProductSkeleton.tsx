export const ProductSkeleton = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-video bg-slate-800" />

      <div className="p-5 space-y-4">
        <div className="h-4 bg-slate-800 rounded w-3/4" />

        <div className="space-y-2">
          <div className="h-3 bg-slate-800 rounded" />
          <div className="h-3 bg-slate-800 rounded w-5/6" />
        </div>

        <div className="flex justify-between items-center pt-4">
          <div className="h-6 bg-slate-800 rounded w-16" />
          <div className="h-10 bg-slate-800 rounded w-24" />
        </div>
      </div>
    </div>
  );
};
