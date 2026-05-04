export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-card p-6 lg:p-8 rounded-lg shadow-lg border border-border">
              <p className="text-4xl lg:text-5xl font-serif font-medium text-foreground">15+</p>
              <p className="mt-2 text-sm text-muted-foreground">Years of Excellence</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              About Apex
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight tracking-tight text-balance">
              Partnering with leaders to shape the future
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Founded on the belief that exceptional consulting requires deep industry knowledge and genuine partnership, Apex has spent over a decade helping organizations transform challenges into opportunities.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our team of seasoned consultants brings diverse expertise across industries, combining analytical rigor with creative problem-solving to deliver lasting impact.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <p className="text-3xl lg:text-4xl font-serif font-medium text-foreground">200+</p>
                <p className="mt-1 text-sm text-muted-foreground">Clients Served</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-serif font-medium text-foreground">50+</p>
                <p className="mt-1 text-sm text-muted-foreground">Expert Consultants</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-serif font-medium text-foreground">95%</p>
                <p className="mt-1 text-sm text-muted-foreground">Client Retention</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
