export default function SkillBadge({ title, children }) {
  return (
    <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.03)] p-4 rounded-xl shadow-sm">
      <div className="text-sm font-semibold mb-2">{title}</div>
      <div className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );
}
