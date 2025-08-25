
import React from 'react';
import { AlertTriangle, Clock, DollarSign, TrendingDown } from 'lucide-react';

const ProblemSection = () => {
  const problems = [
    {
      text: "Orders get lost between sales and dispatch teams",
      impact: "Lost Revenue"
    },
    {
      text: "Finance spends hours chasing payments and reconciling accounts", 
      impact: "Wasted Time"
    },
    {
      text: "Client onboarding is clunky and inconsistent across departments",
      impact: "Poor Experience"
    },
    {
      text: "Teams waste time switching between 5–10 different tools daily",
      impact: "Low Productivity"
    },
    {
      text: "Leadership lacks real-time visibility into operations and performance",
      impact: "Blind Decisions"
    },
    {
      text: "Data silos prevent effective decision making and reporting",
      impact: "Missed Opportunities"
    },
    {
      text: "Manual processes create bottlenecks during peak business periods",
      impact: "Growth Limits"
    },
    {
      text: "Customer inquiries get delayed due to scattered information systems",
      impact: "Churn Risk"
    }
  ];

  const impactAreas = [
    {
      area: "Revenue Impact",
      icon: <DollarSign className="w-6 h-6" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
      issues: [
        "Delayed invoicing costs 2-3% annual revenue ($50K-$300K+ lost)",
        "Manual errors lead to billing disputes and chargebacks",
        "Slow quote generation loses 15-25% of deals to competitors"
      ]
    },
    {
      area: "Operational Costs",
      icon: <Clock className="w-6 h-6" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
      issues: [
        "Administrative overhead consumes 30-40% of team time", 
        "Duplicate data entry across 5+ systems daily",
        "Error correction requires 3-5x more time than prevention"
      ]
    },
    {
      area: "Growth Barriers", 
      icon: <TrendingDown className="w-6 h-6" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
      issues: [
        "Manual processes break down at 2x current volume",
        "Hiring costs increase 40% faster than revenue growth",
        "System limitations prevent expansion into new markets"
      ]
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            Critical Business Impact
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Your Operations Are <span className="text-primary">Bleeding Money</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every day your business operates with manual processes and disconnected systems, 
            you're losing <strong className="text-foreground">thousands in revenue</strong> and 
            <strong className="text-foreground">countless hours of productivity</strong>.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Does This Sound Like Your Business?</h3>
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-background rounded-lg border border-card-border hover:border-primary/20 transition-colors">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-muted-foreground leading-relaxed">{problem.text}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                      {problem.impact}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">The Real Cost to Your Business</h3>
            <div className="space-y-6">
              {impactAreas.map((area, index) => (
                <div key={index} className="p-6 rounded-xl border-2 bg-card border-card-border hover:border-primary/20 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-primary">
                      {area.icon}
                    </div>
                    <h4 className="text-xl font-semibold text-foreground">{area.area}</h4>
                  </div>
                  <ul className="space-y-3">
                    {area.issues.map((issue, issueIndex) => (
                      <li key={issueIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground leading-relaxed">{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-16">
          <div className="bg-card rounded-2xl p-8 md:p-12 text-center border border-card-border">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Stop Accepting "That's Just How We Do Things"
              </h3>
              <p className="text-xl text-muted-foreground mb-6">
                Every month you delay automation is another month of 
                <span className="text-primary font-semibold"> lost revenue</span>, 
                <span className="text-primary font-semibold"> frustrated teams</span>, and 
                <span className="text-primary font-semibold"> missed opportunities</span>.
              </p>
              <div className="bg-muted/30 rounded-lg p-6 border border-card-border">
                <p className="text-lg text-foreground font-medium">
                  The good news? These problems are completely solvable with the right systems and automation.
                </p>
                <p className="text-muted-foreground mt-2">
                  Companies like yours are saving 40+ hours per week and increasing revenue by 15-30% within 90 days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
