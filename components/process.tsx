const steps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We begin by understanding your business objectives, current data landscape, and technical constraints through stakeholder interviews and infrastructure audits.",
  },
  {
    step: "02",
    title: "Roadmaps",
    description:
      "Our team develops a comprehensive roadmap that outlines the architecture, tools, timelines, and resources needed to achieve your data goals.",
  },
  {
    step: "03",
    title: "Implementation",
    description:
      "We execute with precision, building robust solutions using modern best practices while maintaining clear communication throughout the process.",
  },
  {
    step: "04",
    title: "Sustainability",
    description:
      "We ensure your team is equipped to maintain and evolve the solutions through documentation, training, and ongoing advisory support.",
  },
]

export function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
            Our approach
          </p>
          <h2 className="text-3xl font-serif font-medium text-foreground sm:text-4xl lg:text-5xl max-w-2xl mx-auto text-balance">
            A proven methodology for data transformation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={item.step} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-border -translate-x-4" />
              )}
              <div className="bg-background rounded-lg p-8 h-full border border-border">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-foreground font-medium text-sm mb-6">
                  {item.step}
                </span>
                <h3 className="text-lg font-medium text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
