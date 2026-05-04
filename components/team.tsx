const team = [
  {
    name: "Alexandra Chen",
    role: "Managing Partner",
    bio: "Former Head of Data at Fortune 500. 15+ years in enterprise data strategy.",
  },
  {
    name: "Marcus Williams",
    role: "Principal Engineer",
    bio: "Ex-Google cloud architect. Specialist in distributed systems and ML infrastructure.",
  },
  {
    name: "Sarah Okonkwo",
    role: "Director, Analytics",
    bio: "Led analytics teams at multiple startups through IPO. Expert in product analytics.",
  },
  {
    name: "David Park",
    role: "Senior Consultant",
    bio: "Data governance specialist with deep experience in regulated industries.",
  },
]

export function Team() {
  return (
    <section id="team" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
            Leadership
          </p>
          <h2 className="text-3xl font-serif font-medium text-foreground sm:text-4xl lg:text-5xl max-w-2xl text-balance">
            Meet the experts behind your transformation
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="aspect-[3/4] bg-secondary rounded-lg mb-6 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-muted to-secondary flex items-center justify-center">
                  <span className="text-6xl font-serif text-muted-foreground/30">
                    {member.name.charAt(0)}
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-medium text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-sm text-accent mb-3">{member.role}</p>
              <p className="text-sm text-muted-foreground">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
