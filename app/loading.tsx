export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <div className="h-2 w-24 animate-pulse rounded-full bg-white/20" />
        <div className="mt-4 h-6 w-3/4 animate-pulse rounded-full bg-white/10" />
        <div className="mt-3 h-4 w-full animate-pulse rounded-full bg-white/10" />
        <div className="mt-2 h-4 w-5/6 animate-pulse rounded-full bg-white/10" />
      </div>
    </div>
  );
}
