export default function ProfileLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-lime via-lime/80 to-off-white flex flex-col">
      <div className="flex-1 flex flex-col items-center px-6 pt-16 pb-12">
        <div className="max-w-md w-full animate-pulse">
          {/* Avatar */}
          <div className="text-center mb-10">
            <div className="w-24 h-24 rounded-full bg-dark-green/20 mx-auto mb-4" />
            <div className="h-7 bg-dark-green/15 rounded-xl w-40 mx-auto mb-2" />
            <div className="h-4 bg-dark-green/10 rounded-lg w-24 mx-auto" />
          </div>

          {/* Link button skeletons */}
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-full h-14 bg-white/70 rounded-2xl shadow-sm"
              />
            ))}
          </div>

          {/* Branding skeleton */}
          <div className="mt-12 flex justify-center">
            <div className="h-4 bg-dark-green/10 rounded-lg w-36" />
          </div>
        </div>
      </div>
    </div>
  );
}
