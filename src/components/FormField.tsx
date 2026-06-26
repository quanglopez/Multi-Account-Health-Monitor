import { Label } from "@/components/ui/label";

interface Props {
  label: string;
  children: React.ReactNode;
}

export function FormField({ label, children }: Props) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
