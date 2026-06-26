import { Switch } from "@/components/ui/switch";

interface Props {
  label: string;
  defaultChecked?: boolean;
}

export function ToggleRow({ label, defaultChecked }: Props) {
  return (
    <div className="flex items-center justify-between rounded-md border bg-background px-3 py-2">
      <span className="text-sm">{label}</span>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
