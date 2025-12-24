import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-gray-100 flex flex-col">
      <SiteHeader showNav />

      <main className="flex-1">
        <section className="border-b border-surface/60 bg-gradient-to-b from-background to-[#131721]">
          <div className="container grid md:grid-cols-[3fr,2fr] gap-10 items-center py-12 md:py-20">
            <div>
              <p className="text-xs font-mono text-precisionBlue mb-3 tracking-[0.3em] uppercase">
                SQL Server Performance
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
                When SQL Server slows down,
                <span className="text-precisionBlue"> Precision</span> fixes it.
              </h1>
              <p className="text-sm md:text-base text-gray-300 mb-6 max-w-xl">
                PrecisionSQL specializes in elite SQL Server performance tuning,
                query optimization, and high-severity troubleshooting for
                mission-critical systems. 27+ years of experience, available
                nights and weekends.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="px-4 py-2.5 rounded-md bg-precisionBlue text-sm font-medium hover:bg-precisionBlue/90 shadow-soft"
                >
                  Start an engagement
                </a>
                <a
                  href="#services"
                  className="px-4 py-2.5 rounded-md border border-surface text-sm text-gray-200 hover:border-precisionBlue/70 hover:text-white"
                >
                  View capabilities
                </a>
              </div>
              <p className="mt-4 text-xs text-steelGray">
                Weeknights 6–10 pm • Weekends by appointment • Emergency
                escalation available.
              </p>
            </div>

            <div className="bg-surface rounded-xl border border-surface/80 shadow-soft p-5 md:p-6 text-sm">
              <h2 className="text-base font-semibold mb-3">
                Typical problems PrecisionSQL solves
              </h2>
              <ul className="space-y-2 text-gray-200 text-xs md:text-sm">
                <li>- Slow queries and timeouts in production</li>
                <li>- High CPU, blocking, deadlocks, and latch waits</li>
                <li>- Poor index design, missing or unused indexes</li>
                <li>- SPN / Kerberos double-hop authentication failures</li>
                <li>- Painful migrations from older SQL Server versions</li>
                <li>- Misconfigured AlwaysOn and fragile HA setups</li>
                <li>- Corruption events and emergency data recovery</li>
              </ul>
              <div className="mt-4 border-t border-surface/80 pt-3">
                <p className="text-xs text-steelGray">
                  PrecisionSQL is led by James Long, a SQL Server specialist
                  with 27+ years of hands-on experience across SQL Server 2000
                  through 2022.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="border-b border-surface/60">
          <div className="container py-10 md:py-16">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
              Core Services
            </h2>
            <p className="text-sm text-gray-300 mb-7 max-w-xl">
              PrecisionSQL focuses on high-value SQL Server consulting work:
              tuning, troubleshooting, upgrades, and availability.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="bg-surface rounded-lg border border-surface/80 p-4">
                <h3 className="font-semibold mb-2 text-gray-50">
                  Performance Tuning
                </h3>
                <p className="text-gray-300 mb-3">
                  Deep execution plan analysis, query optimization, index
                  design, and configuration tuning.
                </p>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>- Top expensive query analysis</li>
                  <li>- Missing and unused index review</li>
                  <li>- Wait stats and resource bottlenecks</li>
                </ul>
              </div>
              <div className="bg-surface rounded-lg border border-surface/80 p-4">
                <h3 className="font-semibold mb-2 text-gray-50">
                  Health Checks & Hardening
                </h3>
                <p className="text-gray-300 mb-3">
                  Fast, actionable review of performance, stability, and
                  configuration.
                </p>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>- Instance configuration review</li>
                  <li>- TempDB, memory, and I/O diagnostics</li>
                  <li>- Prioritized remediation plan</li>
                </ul>
              </div>
              <div className="bg-surface rounded-lg border border-surface/80 p-4">
                <h3 className="font-semibold mb-2 text-gray-50">
                  Migrations & HA
                </h3>
                <p className="text-gray-300 mb-3">
                  Upgrade and availability guidance for SQL Server 2000–2022.
                </p>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>- Version upgrades and compatibility</li>
                  <li>- AlwaysOn design and validation</li>
                  <li>- Backup, DR, and failover planning</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="packages" className="border-b border-surface/60 bg-[#151926]">
          <div className="container py-10 md:py-16">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
              Engagement Options
            </h2>
            <p className="text-sm text-gray-300 mb-7 max-w-xl">
              Straightforward fixed-price packages for common needs, with
              flexible hourly options for custom work.
            </p>

            <div className="grid md:grid-cols-4 gap-6 text-sm">
              <div className="bg-surface rounded-lg border border-surface/80 p-4 flex flex-col">
                <h3 className="font-semibold mb-1 text-gray-50">
                  SQL Health Check
                </h3>
                <p className="text-xs text-steelGray mb-3">Fixed price</p>
                <p className="text-2xl font-semibold mb-2">$600</p>
                <ul className="text-xs text-gray-300 space-y-1 mb-4">
                  <li>- Instance configuration review</li>
                  <li>- Index and fragmentation overview</li>
                  <li>- Wait stats snapshot</li>
                  <li>- Top recommendations report</li>
                </ul>
                <div className="mt-auto text-xs text-steelGray">
                  Typical turnaround: 24–48 hours.
                </div>
              </div>

              <div className="bg-surface rounded-lg border border-precisionBlue p-4 flex flex-col shadow-soft">
                <h3 className="font-semibold mb-1 text-gray-50">
                  Optimization Package
                </h3>
                <p className="text-xs text-steelGray mb-3">Fixed price</p>
                <p className="text-2xl font-semibold mb-2">$1,200</p>
                <ul className="text-xs text-gray-300 space-y-1 mb-4">
                  <li>- Deep dive into top workloads</li>
                  <li>- Execution plan and index tuning</li>
                  <li>- Targeted code/query rewrites</li>
                  <li>- Before/after performance metrics</li>
                </ul>
                <div className="mt-auto text-xs text-steelGray">
                  Ideal when performance issues are impacting users.
                </div>
              </div>

              <div className="bg-surface rounded-lg border border-surface/80 p-4 flex flex-col">
                <h3 className="font-semibold mb-1 text-gray-50">
                  Kerberos / SPN Repair
                </h3>
                <p className="text-xs text-steelGray mb-3">Fixed price</p>
                <p className="text-2xl font-semibold mb-2">$500</p>
                <ul className="text-xs text-gray-300 space-y-1 mb-4">
                  <li>- SPN validation and correction</li>
                  <li>- Delegation chain verification</li>
                  <li>- Linked server / SSRS auth fixes</li>
                </ul>
                <div className="mt-auto text-xs text-steelGray">
                  High-value, low-friction engagement.
                </div>
              </div>

              <div className="bg-surface rounded-lg border border-surface/80 p-4 flex flex-col">
                <h3 className="font-semibold mb-1 text-gray-50">
                  Hourly Consulting
                </h3>
                <p className="text-xs text-steelGray mb-3">Flexible</p>
                <ul className="text-xs text-gray-300 space-y-1 mb-3">
                  <li>- Weeknights (6–10 pm): $125/hr</li>
                  <li>- After-hours: $150/hr</li>
                  <li>- Weekends: $175/hr</li>
                  <li>- Emergency: $250/hr</li>
                </ul>
                <div className="mt-auto text-xs text-steelGray">
                  Use hourly for custom scenarios and complex projects.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-surface/60">
          <div className="container py-10 md:py-16 grid md:grid-cols-[3fr,2fr] gap-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                About PrecisionSQL
              </h2>
              <p className="text-sm text-gray-300 mb-4">
                PrecisionSQL is led by James Long, a senior SQL Server
                performance specialist with over 27 years of industry
                experience, including 22 years working with large-scale,
                mission-critical SQL Server environments.
              </p>
              <p className="text-sm text-gray-300 mb-4">
                Experience spans SQL Server 2000 through SQL Server 2022,
                covering performance tuning, query design, indexing, migrations,
                AlwaysOn, Kerberos/SPN issues, corruption repair, and disaster
                recovery strategy.
              </p>
              <p className="text-sm text-gray-300">
                PrecisionSQL often works alongside internal IT teams and MSPs as
                an escalation resource when built-in tools, generic guidance, or
                vendor support have not resolved the issue.
              </p>
            </div>
            <div className="bg-surface rounded-lg border border-surface/80 p-4 text-sm">
              <h3 className="font-semibold mb-2 text-gray-50">
                Typical Engagement Flow
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-gray-300 text-xs">
                <li>Scoping call and environment overview</li>
                <li>Access and diagnostic script execution</li>
                <li>Analysis of waits, queries, and indexes</li>
                <li>Remediation plan and tuning changes</li>
                <li>Validation and final documentation</li>
              </ol>
              <p className="mt-4 text-xs text-steelGray">
                All work is done with a focus on safety, rollback options, and
                clear communication.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#11141d]">
          <div className="container py-10 md:py-16 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                Request a consultation
              </h2>
              <p className="text-sm text-gray-300 mb-4 max-w-md">
                Share a brief summary of your SQL Server environment and the
                issues you are facing. You&apos;ll receive a response with next
                steps and suggested engagement options.
              </p>
              <div className="text-sm text-gray-300">
                <p>
                  Email:{" "}
                  <a
                    href="mailto:james@PrecisionSQL.com"
                    className="text-precisionBlue hover:underline"
                  >
                    james@PrecisionSQL.com
                  </a>
                </p>
                <p>Website: PrecisionSQL.com</p>
                <p className="mt-3 text-xs text-steelGray">
                  Availability: Weeknights 6–10 pm, weekends by appointment.
                </p>
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-surface/80 p-5 text-sm">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
