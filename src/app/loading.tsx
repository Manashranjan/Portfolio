export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
      <div className="relative size-12">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-brand-pink-100 border-t-brand-pink-500" />
      </div>
      <p className="text-sm text-muted-foreground">Loading…</p>
    </div>
  );
}
