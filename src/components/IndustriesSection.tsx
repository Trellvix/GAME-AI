
const IndustriesSection = () => {
  const industries = [
    {
      category: "Distributors",
      subcategories: ["Appliances", "Industrial Equipment", "FMCG", "Construction Materials", "Electronics"],
      description: "Complex supply chain and inventory management automation",
      commonSolutions: ["Order management", "Inventory tracking", "Supplier coordination", "Customer portals"]
    },
    {
      category: "Manufacturers", 
      subcategories: ["Wires & Cables", "Steel & Metals", "Electronics", "Auto Parts", "Textiles"],
      description: "Production planning and quality control systems",
      commonSolutions: ["Production scheduling", "Quality management", "Compliance tracking", "Equipment monitoring"]
    },
    {
      category: "Agencies",
      subcategories: ["Marketing", "Digital", "Creative", "Advertising", "Consulting"],
      description: "Client management and project delivery automation",
      commonSolutions: ["Project management", "Client reporting", "Resource allocation", "Billing automation"]
    },
    {
      category: "Service Providers",
      subcategories: ["Logistics", "IT Services", "Events", "Healthcare", "Professional Services"],
      description: "Service delivery and customer experience optimization",
      commonSolutions: ["Service scheduling", "Customer communication", "Performance tracking", "Quality assurance"]
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-title mb-4">Industries We Serve</h2>
          <p className="text-body max-w-3xl mx-auto">
            Deep industry expertise across verticals, understanding unique workflows, 
            compliance requirements, and operational challenges specific to your business.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <div key={index} className="card-subtle">
              <h3 className="text-subheading mb-3">{industry.category}</h3>
              <p className="text-body-sm mb-4">{industry.description}</p>
              
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">Specializations</div>
                  <div className="flex flex-wrap gap-2">
                    {industry.subcategories.map((sub, subIndex) => (
                      <span key={subIndex} className="tech-badge text-xs">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">Common Solutions</div>
                  <ul className="grid grid-cols-2 gap-1">
                    {industry.commonSolutions.map((solution, solutionIndex) => (
                      <li key={solutionIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1 h-1 bg-primary rounded-full" />
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="card bg-accent">
            <h3 className="text-lg font-medium text-accent-foreground mb-4">
              Don't See Your Industry?
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              We work with businesses across all B2B verticals. Our custom approach adapts to any industry's unique requirements.
            </p>
            <a 
              href="https://cal.com/pranav-mahaveer/30min" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Discuss Your Industry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
