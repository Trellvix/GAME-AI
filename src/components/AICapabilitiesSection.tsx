
import { FileText, TrendingUp, MessageSquare, Activity } from "lucide-react";

const AICapabilitiesSection = () => {
  const capabilities = [
    {
      title: "Intelligent Document Processing",
      description: "AI extracts and processes invoices, contracts, and forms automatically",
      features: ["OCR & Data Extraction", "Smart Classification", "Validation Rules"],
      icon: FileText
    },
    {
      title: "Predictive Analytics",
      description: "Forecast demand, identify risks, and optimize resource allocation",
      features: ["Sales Forecasting", "Risk Assessment", "Capacity Planning"],
      icon: TrendingUp
    },
    {
      title: "Natural Language Processing",
      description: "AI understands and responds to customer inquiries and internal requests",
      features: ["Smart Routing", "Auto-Responses", "Sentiment Analysis"],
      icon: MessageSquare
    },
    {
      title: "Process Intelligence",
      description: "AI monitors workflows and suggests optimizations automatically",
      features: ["Bottleneck Detection", "Performance Metrics", "Automation Suggestions"],
      icon: Activity
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-title mb-4">AI Does the Heavy Lifting</h2>
          <p className="text-body max-w-3xl mx-auto">
            Our systems don't just automate tasks—they think, learn, and improve your operations 
            using advanced artificial intelligence tailored for B2B workflows.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <div key={index} className="card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent border border-card-border rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">{capability.title}</h3>
                    <p className="text-body-sm mb-4">{capability.description}</p>
                    <ul className="space-y-1">
                      {capability.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1 h-1 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 grid md:grid-cols-4 gap-6">
          <div className="stat-card">
            <div className="stat-number">95%</div>
            <div className="stat-label">Accuracy Rate</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10x</div>
            <div className="stat-label">Faster Processing</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Continuous Learning</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">Zero</div>
            <div className="stat-label">Manual Errors</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AICapabilitiesSection;
