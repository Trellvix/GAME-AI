
const ROICalculatorSection = () => {
  const calculations = [
    {
      scenario: "Small Distribution Company",
      employees: "10-25 employees",
      currentCost: "$15,000/month",
      savings: "$9,000/month",
      roi: "360%",
      payback: "3 months"
    },
    {
      scenario: "Mid-Size Manufacturing",
      employees: "50-100 employees", 
      currentCost: "$35,000/month",
      savings: "$22,000/month",
      roi: "440%",
      payback: "2.5 months"
    },
    {
      scenario: "Large Service Provider",
      employees: "200+ employees",
      currentCost: "$75,000/month",
      savings: "$48,000/month",
      roi: "480%",
      payback: "2 months"
    }
  ];

  return (
    <section className="section-alt">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-title mb-4">ROI Calculator & Business Impact</h2>
          <p className="text-body max-w-3xl mx-auto">
            See how automation transforms your bottom line. These are real calculations 
            based on our client implementations across different business sizes.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {calculations.map((calc, index) => (
            <div key={index} className="card">
              <h3 className="text-lg font-medium text-foreground mb-2">{calc.scenario}</h3>
              <p className="text-sm text-muted-foreground mb-6">{calc.employees}</p>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-subtle-border">
                  <span className="text-sm text-muted-foreground">Current Manual Cost</span>
                  <span className="font-medium text-foreground">{calc.currentCost}</span>
                </div>
                
                <div className="flex justify-between items-center pb-2 border-b border-subtle-border">
                  <span className="text-sm text-muted-foreground">Monthly Savings</span>
                  <span className="font-medium text-success">{calc.savings}</span>
                </div>
                
                <div className="flex justify-between items-center pb-2 border-b border-subtle-border">
                  <span className="text-sm text-muted-foreground">Annual ROI</span>
                  <span className="font-bold text-primary">{calc.roi}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Payback Period</span>
                  <span className="font-medium text-foreground">{calc.payback}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 card bg-accent">
          <div className="text-center">
            <h3 className="text-xl font-medium text-accent-foreground mb-4">
              Calculate Your Custom ROI
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Get a personalized ROI analysis based on your specific workflows and team size
            </p>
            <a 
              href="https://cal.com/pranav-mahaveer/30min" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Get Your ROI Analysis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculatorSection;
