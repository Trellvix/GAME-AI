
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      title: "Operations Director",
      company: "TechFlow Solutions",
      content: "Our custom automation platform transformed our entire workflow. We went from manually processing 200+ client requests per week to having everything automated with real-time tracking. The AI-powered routing system reduced our response time from 6 hours to under 30 minutes. Revenue increased by 40% in the first quarter alone due to improved efficiency and client satisfaction.",
      results: "40% revenue increase, 90% faster response times"
    },
    {
      name: "Michael Rodriguez",
      title: "CEO",
      company: "GrowthMax Agency",
      content: "The integrated CRM and project management system eliminated our data silos completely. Before automation, our team spent 15 hours weekly on manual reporting and client updates. Now everything is automated with beautiful dashboards that our clients love. We've scaled from 50 to 200 active clients without adding staff, and our profit margins improved by 35%.",
      results: "300% client capacity increase, 35% profit margin improvement"
    },
    {
      name: "Jennifer Park",
      title: "Finance Manager",
      company: "Precision Manufacturing",
      content: "The automated invoicing and payment tracking system was a game-changer for our cash flow. We used to have 45-day average collection periods with constant follow-ups. Now it's down to 18 days with automated reminders and payment processing. The system paid for itself in 2 months through improved cash flow alone. Our accounting team can now focus on strategic analysis instead of chasing payments.",
      results: "60% faster collections, 2-month ROI payback"
    },
    {
      name: "David Thompson",
      title: "VP of Operations",
      company: "ServicePro Network",
      content: "Our multi-location service business was drowning in coordination chaos. The custom automation platform created seamless communication between our 8 locations, automated technician scheduling, and provided real-time visibility into all operations. Customer satisfaction scores jumped from 3.2 to 4.8 stars, and we reduced operational costs by 28% while handling 60% more service calls.",
      results: "60% more capacity, 28% cost reduction, 4.8/5 customer rating"
    },
    {
      name: "Lisa Wang",
      title: "Marketing Director",
      company: "Digital Dynamics",
      content: "The lead nurturing automation transformed our conversion rates dramatically. We went from manually following up with prospects to having intelligent, personalized sequences that adapt based on behavior. Our lead-to-customer conversion rate improved from 8% to 24%, and our sales team can now focus on closing deals instead of chasing leads. Monthly recurring revenue grew by 180% in 6 months.",
      results: "200% conversion rate improvement, 180% MRR growth"
    },
    {
      name: "Robert Kim",
      title: "COO",
      company: "LogiCore Systems",
      content: "The supply chain automation platform eliminated our inventory nightmares. We used to have either stockouts or overstock situations costing us $50K monthly. The AI-powered demand forecasting and automated reordering system optimized our inventory levels perfectly. We reduced carrying costs by 45% while improving fulfillment rates to 99.2%. The ROI was incredible - saved $400K in the first year.",
      results: "45% inventory cost reduction, $400K annual savings"
    },
    {
      name: "Amanda Foster",
      title: "HR Director",
      company: "TalentBridge Corp",
      content: "Our employee onboarding and performance management automation revolutionized our HR processes. New hire processing time dropped from 3 weeks to 2 days, and our employee satisfaction scores increased by 40%. The automated performance tracking and feedback systems improved retention by 25%. We can now onboard 3x more employees with the same HR team size.",
      results: "85% faster onboarding, 25% better retention, 3x capacity"
    },
    {
      name: "James Mitchell",
      title: "Founder",
      company: "InnovateNow Consulting",
      content: "The comprehensive business automation suite transformed our consulting firm from a chaotic startup to a well-oiled machine. Client project tracking, automated reporting, and integrated billing systems eliminated 90% of our administrative overhead. We went from working 70-hour weeks to 45-hour weeks while doubling our client base. The automated client communication keeps everyone informed and happy.",
      results: "50% more clients, 35% fewer work hours, 90% less admin overhead"
    }
  ];

  return (
    <section className="section-alt overflow-hidden">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-title mb-4">Client Success Stories</h2>
          <p className="text-body max-w-3xl mx-auto text-muted-foreground">
            Real businesses, real results. See how our automation solutions have transformed operations and driven growth for companies across industries.
          </p>
        </div>
        
        {/* Auto-scrolling testimonials */}
        <div className="relative">
          <div className="flex animate-scroll-left space-x-8">
            {/* First set of testimonials */}
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-96 card">
                <div className="mb-6">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    "{testimonial.content}"
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {testimonial.results}
                  </div>
                </div>
                <div className="border-t border-card-border pt-4">
                  <div className="font-medium text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  <div className="text-sm font-medium text-primary">{testimonial.company}</div>
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {testimonials.map((testimonial, index) => (
              <div key={`duplicate-${index}`} className="flex-shrink-0 w-96 card">
                <div className="mb-6">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    "{testimonial.content}"
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {testimonial.results}
                  </div>
                </div>
                <div className="border-t border-card-border pt-4">
                  <div className="font-medium text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  <div className="text-sm font-medium text-primary">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <a 
            href="https://cal.com/pranav-mahaveer/30min" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Start Your Success Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
