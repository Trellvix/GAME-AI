
const SupportSection = () => {
  const supportTiers = [
    {
      tier: "Foundation Support",
      price: "$100/month",
      features: [
        "Bug fixes & system maintenance",
        "Email support (48-hour response)",
        "Monthly system health reports",
        "Basic performance monitoring",
        "Security updates & patches"
      ]
    },
    {
      tier: "Growth Support", 
      price: "$250/month",
      features: [
        "Everything in Foundation Support",
        "Priority support (24-hour response)",
        "Proactive system optimization",
        "Feature enhancements & updates",
        "Quarterly business reviews",
        "Advanced analytics & reporting"
      ]
    },
    {
      tier: "Enterprise Support",
      price: "$500/month", 
      features: [
        "Everything in Growth Support",
        "Dedicated account manager",
        "24/7 priority support (4-hour SLA)",
        "Continuous system improvements",
        "Strategic consulting sessions",
        "Custom feature development",
        "Disaster recovery & backup management"
      ]
    }
  ];

  const maintenanceAreas = [
    {
      area: "System Monitoring",
      activities: [
        "24/7 automated system monitoring",
        "Performance metrics tracking",
        "Uptime & availability monitoring",
        "Error detection & alerting"
      ]
    },
    {
      area: "Proactive Maintenance",
      activities: [
        "Regular system health checks",
        "Performance optimization",
        "Security patches & updates",
        "Backup verification & testing"
      ]
    },
    {
      area: "Enhancement Services",
      activities: [
        "Feature improvements & additions",
        "Workflow optimization",
        "Integration updates",
        "User experience enhancements"
      ]
    },
    {
      area: "Business Growth Support",
      activities: [
        "Scaling recommendations",
        "New workflow development", 
        "Strategic system planning",
        "Technology roadmap guidance"
      ]
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-title mb-4">Ongoing Support & Maintenance</h2>
          <p className="text-body max-w-3xl mx-auto">
            Your system's success doesn't end at launch. We provide comprehensive ongoing support 
            to ensure optimal performance, continuous improvement, and business growth alignment.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {supportTiers.map((tier, index) => (
            <div key={index} className={`card ${index === 1 ? 'border-2 border-primary' : ''}`}>
              <div className="text-center mb-6">
                <h3 className="text-lg font-medium text-foreground mb-2">{tier.tier}</h3>
                <div className="text-2xl font-bold text-primary">{tier.price}</div>
                {index === 1 && (
                  <div className="inline-flex items-center gap-2 px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mt-2">
                    Most Popular
                  </div>
                )}
              </div>
              
              <ul className="space-y-3">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-success rounded-full mt-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {maintenanceAreas.map((area, index) => (
            <div key={index} className="card-minimal">
              <h3 className="text-lg font-medium text-foreground mb-4">{area.area}</h3>
              <ul className="space-y-2">
                {area.activities.map((activity, activityIndex) => (
                  <li key={activityIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    {activity}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="card bg-accent">
          <div className="text-center">
            <h3 className="text-xl font-medium text-accent-foreground mb-4">
              Support Guarantee
            </h3>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <div className="text-2xl font-bold text-accent-foreground mb-1">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime SLA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent-foreground mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">System Monitoring</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent-foreground mb-1">4hr</div>
                <div className="text-sm text-muted-foreground">Emergency Response</div>
              </div>
            </div>
            <a 
              href="https://cal.com/pranav-mahaveer/30min" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Discuss Support Needs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
