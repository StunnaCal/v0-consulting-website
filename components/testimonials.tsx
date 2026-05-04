import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Apex transformed our approach to market expansion. Their strategic insights and hands-on support helped us achieve 40% growth in just 18 months.",
    author: "Sarah Chen",
    role: "CEO, TechForward Inc.",
  },
  {
    quote: "The team&apos;s operational expertise delivered immediate impact. We reduced costs by 25% while improving customer satisfaction scores across the board.",
    author: "Michael Rodriguez",
    role: "COO, Global Logistics Corp.",
  },
  {
    quote: "Working with Apex felt like having an extension of our own leadership team. Their commitment to our success was evident in every interaction.",
    author: "Emma Thompson",
    role: "Managing Director, Innovate Partners",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/60">
            Client Success
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-primary-foreground leading-tight tracking-tight text-balance">
            Trusted by industry leaders
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 border border-primary-foreground/10 rounded-lg"
            >
              <Quote className="w-8 h-8 text-primary-foreground/30" />
              <p className="mt-6 text-primary-foreground/80 leading-relaxed">
                {testimonial.quote}
              </p>
              <div className="mt-8">
                <p className="font-semibold text-primary-foreground">{testimonial.author}</p>
                <p className="text-sm text-primary-foreground/60">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
