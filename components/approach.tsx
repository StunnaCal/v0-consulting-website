const steps = [
  {
    step: "01",
    title: "Discover",
    description: "We begin with deep listening and comprehensive analysis to understand your unique challenges, goals, and organizational context.",
  },
  {
    step: "02",
    title: "Strategize",
    description: "Our experts develop tailored solutions, drawing on proven methodologies and industry best practices to create actionable roadmaps.",
  },
  {
    step: "03",
    title: "Execute",
    description: "We work alongside your team to implement strategies, ensuring seamless integration and building internal capabilities for sustained success.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Our Approach
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight tracking-tight text-balance">
            A proven framework for transformation
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Every engagement follows our refined methodology, adapted to your specific needs and designed to deliver measurable results.
          </p>
        </div>

        <div className="mt-16 lg:mt-20">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                {/* Connector Line (hidden on mobile and last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-border" />
                )}
                
                <div className="relative text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-foreground text-primary-foreground">
                    <span className="text-lg font-semibold">{item.step}</span>
                  </div>
                  <h3 className="mt-6 text-xl lg:text-2xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
