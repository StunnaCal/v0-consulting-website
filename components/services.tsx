import { TrendingUp, Users, BarChart3, Lightbulb } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Strategy & Growth",
    description: "Develop robust business strategies that drive sustainable growth and market leadership. We help you identify opportunities and navigate complex challenges.",
    icon: TrendingUp,
  },
  {
    number: "02",
    title: "Operations Excellence",
    description: "Streamline processes, reduce costs, and enhance operational efficiency. Our data-driven approach ensures measurable improvements across your organization.",
    icon: BarChart3,
  },
  {
    number: "03",
    title: "Digital Transformation",
    description: "Embrace technology to modernize your business. From digital strategy to implementation, we guide your transformation journey every step of the way.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Leadership & Change",
    description: "Build high-performing teams and cultivate leadership capabilities. We help organizations navigate change and develop future-ready talent.",
    icon: Users,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Our Services
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight tracking-tight text-balance">
            Comprehensive consulting solutions
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service) => (
            <div
              key={service.number}
              className="group p-8 lg:p-10 border border-border rounded-lg hover:border-foreground/20 transition-colors bg-card"
            >
              <div className="flex items-start justify-between">
                <span className="text-5xl lg:text-6xl font-serif font-light text-muted-foreground/40">
                  {service.number}
                </span>
                <service.icon className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <h3 className="mt-6 text-xl lg:text-2xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
