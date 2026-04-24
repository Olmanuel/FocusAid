export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5f7fa]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-9 h-9 rounded-full border-4 border-[#335cff] border-t-transparent animate-spin" />
        <p className="text-[13px] text-[#99a0ae]">Loading Focus Aid…</p>
      </div>
    </div>
  );
}
