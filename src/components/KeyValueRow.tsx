interface Props {
  label: string;
  value: React.ReactNode;
}

export function KeyValueRow({ label, value }: Props) {
  return (
    <div className="flex items-center justify-between rounded-md border bg-background px-3 py-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
