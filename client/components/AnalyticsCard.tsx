interface AnalyticsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
}

export default function AnalyticsCard({ icon, title, value }: AnalyticsCardProps) {
  return (
    <div className="flex flex-col gap-2 p-4 bg-white rounded-lg w-full">
      <div className="flex items-center gap-1">
        {icon}
        <span className="text-base font-bold text-text-subtle">{title}</span>
      </div>
      <div className="text-xl font-bold text-text-default">{value}</div>
    </div>
  );
}
