import { Asterisk } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-lime flex flex-col items-center justify-center px-6">
      <div className="animate-fade-in text-center">
        <div className="w-16 h-16 rounded-full border-2 border-dark-green flex items-center justify-center mx-auto mb-6 animate-spin-slow">
          <Asterisk className="w-8 h-8 text-dark-green" strokeWidth={2.5} />
        </div>
        <p className="font-display font-bold text-lg text-dark-green/70">
          Loading...
        </p>
      </div>
    </div>
  );
}
