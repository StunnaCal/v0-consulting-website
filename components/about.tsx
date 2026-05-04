const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "12", label: "Years Experience" },
  { value: "98%", label: "Client Retention" },
  { value: "40+", label: "Enterprise Clients" },
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
              About us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight tracking-tight mb-8 text-balance">
              Allies in innovation, precision, and efficiency.
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Dataform was founded with a simple mission: to help organizations
                navigate the complex landscape of modern data and emerge with
                clear, actionable strategies that drive real business value.
              </p>
              <p>
                Our team combines deep technical expertise with strategic business
                acumen. We don&apos;t just build systems—we architect solutions that
                align with your goals and scale with your ambitions.
              </p>
              <p>
                Whether you&apos;re modernizing legacy infrastructure, implementing
                AI capabilities, or building a data-first culture, we&apos;re here
                to guide every step of the transformation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-secondary/50 rounded-lg p-8 text-center"
              >
                <p className="text-4xl lg:text-5xl font-serif font-medium text-foreground mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
