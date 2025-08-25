
import React from 'react';
import { Search, Layers, Code, Rocket, CheckCircle, Clock, Users, TrendingUp, Target } from 'lucide-react';

const ApproachSection = () => {
  const approaches = [
    {
      step: "Map & Analyze",
      icon: <Search className="w-6 h-6" />,
      color: "bg-primary",
      description: "We deep-dive into your operations to uncover hidden inefficiencies and quantify improvement opportunities",
      details: [
        "Complete workflow documentation and analysis", 
        "Stakeholder interviews across all departments", 
        "Pain point identification with impact scoring", 
        "ROI opportunity assessment with projected savings"
      ],
      outcome: "Clear roadmap with $50K-$500K+ savings identified"
    },
    {
      step: "Design & Architect", 
      icon: <Layers className="w-6 h-6" />,
      color: "bg-primary",
      description: "We architect a unified system that eliminates tool-switching and creates seamless workflows",
      details: [
        "Enterprise-grade system architecture design", 
        "Intuitive user experience that teams actually love", 
        "Strategic integration planning for all your tools", 
        "Security-first framework with compliance built-in"
      ],
      outcome: "Single system replacing 5-10 disconnected tools"
    },
    {
      step: "Build & Integrate",
      icon: <Code className="w-6 h-6" />,
      color: "bg-primary",
      description: "We build your custom solution using cutting-edge technology, tailored specifically to your business",
      details: [
        "Custom development with scalable architecture", 
        "Seamless third-party integrations (CRM, ERP, etc.)", 
        "AI-powered automation for repetitive tasks", 
        "Rigorous testing and quality assurance"
      ],
      outcome: "Production-ready system built for your exact needs"
    },
    {
      step: "Deploy & Optimize",
      icon: <Rocket className="w-6 h-6" />,
      color: "bg-primary",
      description: "We ensure smooth adoption with comprehensive training and provide ongoing optimization",
      details: [
        "Phased rollout to minimize business disruption", 
        "Comprehensive team training and documentation", 
        "Real-time performance monitoring and analytics", 
        "Continuous optimization based on usage data"
      ],
      outcome: "40+ hours saved per week within first month"
    }
  ];

  const guarantees = [
    {
      icon: <Clock className="w-5 h-5" />,
      title: "4-16 Weeks",
      subtitle: "Implementation",
      description: "From kickoff to go-live"
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      title: "100%",
      subtitle: "Custom Built",
      description: "No cookie-cutter solutions"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "∞",
      subtitle: "Ongoing Support",
      description: "We're your long-term partner"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "15-30%",
      subtitle: "Revenue Increase",
      description: "Typical client results"
    }
  ];

  return (
    <section className="section-alt">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
          <Target className="w-4 h-4" />
          <span>Proven Transformation Process</span>
        </div>
        <h2 className="text-4xl font-bold text-foreground mb-6">
          From <span className="text-primary">Chaos</span> to <span className="text-primary">Clarity</span> in 16 Weeks
        </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Our battle-tested methodology has helped <strong>200+ companies</strong> eliminate operational bottlenecks, 
            save thousands of hours, and unlock millions in revenue growth.
          </p>
        </div>
        
        <div className="space-y-8">
          {approaches.map((approach, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < approaches.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-16 bg-gradient-to-b from-gray-300 to-transparent z-0" />
              )}
              
              <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300 relative z-10">
                <div className="flex items-start gap-6">
                  {/* Step Number & Icon */}
                  <div className="flex flex-col items-center gap-3 flex-shrink-0">
                    <div className={`w-12 h-12 ${approach.color} text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg`}>
                      {index + 1}
                    </div>
                    <div className="text-white p-2 bg-gray-100 rounded-lg">
                      {approach.icon}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{approach.step}</h3>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">{approach.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">What We Do</h4>
                        <ul className="space-y-2">
                          {approach.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start gap-3">
                              <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 text-sm leading-relaxed">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Your Outcome</h4>
                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-100">
                          <p className="text-gray-800 font-medium">{approach.outcome}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16">
          <div className="bg-muted/30 rounded-2xl p-8 md:p-12 border border-card-border">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Our Commitment to Your Success
            </h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We don't just build systems – we transform businesses. Here's what you can expect:
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="text-center">
                <div className="bg-background/50 backdrop-blur-sm rounded-xl p-6 border border-card-border hover:bg-background/80 transition-colors">
                  <div className="text-primary mb-3 flex justify-center">
                    {guarantee.icon}
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                    {guarantee.title}
                  </div>
                  <div className="text-sm font-semibold text-muted-foreground mb-2">
                    {guarantee.subtitle}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {guarantee.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm">
              <strong className="text-foreground">Risk-Free Guarantee:</strong> If you don't see measurable improvements within 90 days, we'll work for free until you do.
            </p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
