import { ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Data Strategy",
    description:
      "Develop comprehensive data governance frameworks, quality standards, and organizational data culture. We help you treat data as a strategic asset.",
  },
  {
    number: "02",
    title: "Data Analytics & BI",
    description:
      "Transform raw data into actionable insights. We build dashboards, reporting systems, and analytics platforms that empower data-driven decision making across your organization.",
  },
  {
    number: "03",
    title: "Data Engineering",
    description:
      "Design and implement robust data pipelines, warehouses, and lakes. We architect scalable infrastructure that ensures your data is reliable, accessible, and ready for analysis.",
  },
  {
    number: "04",
    title: "AI & Machine Learning",
    description:
      "Leverage advanced algorithms and models to automate processes, predict outcomes, and discover hidden patterns. From proof of concept to production deployment.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
            What we do
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight tracking-tight max-w-3xl text-balance">
            Our services span every stage of the data transformation journey.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden">
          {services.map((service) => (
            <div
              key={service.number}
              className="group bg-background p-8 lg:p-12 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-5xl font-serif text-muted-foreground/30 font-medium">
                  {service.number}
                </span>
                <Link
                  href="#contact"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <ArrowRight className="h-5 w-5 text-foreground" />
                </Link>
              </div>
              <h3 className="text-xl font-medium text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
