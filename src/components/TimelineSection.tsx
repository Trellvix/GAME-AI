
const TimelineSection = () => {
  const milestones = [
    {
      week: "Week 1",
      title: "Discovery & Requirements",
      description: "Stakeholder interviews, process mapping, and technical requirements gathering",
      deliverables: ["Process documentation", "Technical specifications", "Project timeline"]
    },
    {
      week: "Week 2-3",
      title: "Design & Architecture",
      description: "System design, user experience planning, and integration architecture",
      deliverables: ["System architecture", "UI/UX mockups", "Integration plan"]
    },
    {
      week: "Week 4-6",
      title: "Core Development",
      description: "Building core functionality, database setup, and initial integrations",
      deliverables: ["Core features", "Database schema", "Basic integrations"]
    },
    {
      week: "Week 7-8",
      title: "Advanced Features",
      description: "AI implementation, advanced workflows, and custom business logic",
      deliverables: ["AI features", "Complex workflows", "Business rules"]
    },
    {
      week: "Week 9-10",
      title: "Testing & Training",
      description: "User acceptance testing, performance optimization, and team training",
      deliverables: ["Tested system", "Performance reports", "Training materials"]
    },
    {
      week: "Week 11+",
      title: "Launch & Support",
      description: "Production deployment, go-live support, and ongoing optimization",
      deliverables: ["Live system", "Support documentation", "Maintenance plan"]
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-title mb-4">Implementation Timeline & Milestones</h2>
          <p className="text-body max-w-3xl mx-auto">
            Clear milestones and deliverables ensure your project stays on track. 
            We provide weekly updates and maintain transparent communication throughout.
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-subtle-border"></div>
          
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative flex items-start gap-6">
                <div className="w-16 h-16 bg-primary border-4 border-background rounded-full flex items-center justify-center flex-shrink-0 z-10">
                  <div className="text-xs font-bold text-primary-foreground">{index + 1}</div>
                </div>
                
                <div className="card flex-1">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="md:w-1/4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent border border-card-border rounded-full text-xs font-medium text-accent-foreground mb-2">
                        {milestone.week}
                      </div>
                      <h3 className="text-lg font-medium text-foreground">{milestone.title}</h3>
                    </div>
                    
                    <div className="md:w-2/4">
                      <p className="text-sm text-muted-foreground mb-4">{milestone.description}</p>
                    </div>
                    
                    <div className="md:w-1/4">
                      <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">Deliverables</div>
                      <ul className="space-y-1">
                        {milestone.deliverables.map((deliverable, deliverableIndex) => (
                          <li key={deliverableIndex} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="w-1 h-1 bg-primary rounded-full" />
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="card bg-accent">
            <h3 className="text-lg font-medium text-accent-foreground mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Book your discovery call and receive a customized implementation timeline for your project.
            </p>
            <a 
              href="https://cal.com/pranav-mahaveer/30min" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Start Your Timeline
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
