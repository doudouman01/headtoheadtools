interface CtaButtonProps { label: string; href: string; color?: string; }

export default function CtaButton({ label, href, color = "blue" }: CtaButtonProps) {
  const colors: Record<string, string> = {
    blue: "bg-blue-600 hover:bg-blue-700",
    green: "bg-green-600 hover:bg-green-700",
    purple: "bg-purple-600 hover:bg-purple-700",
    orange: "bg-orange-600 hover:bg-orange-700",
    pink: "bg-pink-600 hover:bg-pink-700",
    cyan: "bg-cyan-600 hover:bg-cyan-700",
    amber: "bg-amber-600 hover:bg-amber-700",
    indigo: "bg-indigo-600 hover:bg-indigo-700",
    emerald: "bg-emerald-600 hover:bg-emerald-700",
  };

  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className={`inline-flex items-center gap-2 px-6 py-3 ${colors[color] || colors.blue} text-white font-semibold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all`}>
      {label} <span className="text-lg">→</span>
    </a>
  );
}
