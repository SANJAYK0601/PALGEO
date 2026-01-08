import { Inbox } from "lucide-react";

type EmptyStateProps = {
  title?: string;
  description?: string;
};

export default function EmptyState({
  title = "No data recorded",
  description = "There is currently no information available for this section.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-gray-500">
      <Inbox className="w-10 h-10 mb-3 text-gray-400" />
      <h4 className="font-medium">{title}</h4>
      <p className="text-sm text-center max-w-xs">{description}</p>
    </div>
  );
}
