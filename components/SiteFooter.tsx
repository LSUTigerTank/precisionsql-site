export default function SiteFooter({ rightText }: { rightText?: string }) {
  return (
    <footer className="border-t border-surface/60 bg-background">
      <div className="container py-4 text-xs text-steelGray flex flex-col md:flex-row items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} PrecisionSQL.com</span>
        <span>{rightText ?? "SQL Server Performance · Tuning · Troubleshooting"}</span>
      </div>
    </footer>
  );
}
