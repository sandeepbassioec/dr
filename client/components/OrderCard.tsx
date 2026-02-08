import { Link } from "react-router-dom";

interface OrderCardProps {
  shopName: string;
  ymm: string;
  transactionId: string;
  daysAgo: string;
  hasImage?: boolean;
}

export default function OrderCard({
  shopName,
  ymm,
  transactionId,
  daysAgo,
  hasImage,
}: OrderCardProps) {
  return (
    <div className="flex flex-col gap-1 p-2 bg-white rounded-lg border border-gray-border w-full min-w-[280px]">
      {hasImage && <div className="w-full h-32 bg-gray-300 rounded mb-2" />}
      <div className="font-bold text-base text-text-default">{shopName}</div>
      <div className="text-base text-text-subtle">{ymm}</div>
      <div className="text-base text-text-subtle">{transactionId}</div>
      <div className="flex justify-between items-end">
        <Link
          to="/order/346374"
          className="text-base text-link-blue hover:underline"
        >
          Manage
        </Link>
        <span className="text-sm text-text-subtle">{daysAgo}</span>
      </div>
    </div>
  );
}
