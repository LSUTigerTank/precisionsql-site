export default function BrandMark({
  subtitle = "Performance Engineering"
}: {
  subtitle?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-precisionBlue flex items-center justify-center text-xs font-mono">
        SQL
      </div>
      <div>
        <div className="text-lg font-semibold tracking-tight">PrecisionSQL</div>
        <div className="text-xs text-steelGray uppercase tracking-[0.18em]">
          {subtitle}
        </div>
      </div>
    </div>
  );
}
