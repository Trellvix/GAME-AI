
import { Settings } from "lucide-react";

const TechStackSection = () => {
  const platforms = [
    { 
      name: "Retool", 
      category: "Internal Tools",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      )
    },
    { 
      name: "SmartSuite", 
      category: "Workflow",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
      )
    },
    { 
      name: "Bubble", 
      category: "Web Apps",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10"/>
          <circle cx="12" cy="12" r="6" fill="white"/>
          <circle cx="12" cy="12" r="2"/>
        </svg>
      )
    },
    { 
      name: "Make.com", 
      category: "Automation",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L22 8.5v7L12 22 2 15.5v-7L12 2z"/>
          <path d="M12 8v8M8 10l8 4M8 14l8-4" stroke="white" strokeWidth="1.5"/>
        </svg>
      )
    },
    { 
      name: "n8n", 
      category: "Integration",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      )
    },
    { 
      name: "Airtable", 
      category: "Database",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h6v2H7v-2z"/>
        </svg>
      )
    }
  ];

  const integrations = [
    { 
      name: "SAP", 
      category: "ERP",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h6v6H3V3zm0 12h6v6H3v-6zm12-12h6v6h-6V3zm0 12h6v6h-6v-6z"/>
        </svg>
      )
    },
    { 
      name: "Salesforce", 
      category: "CRM",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
          <circle cx="12" cy="12" r="4"/>
        </svg>
      )
    },
    { 
      name: "HubSpot", 
      category: "CRM",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z"/>
          <path d="M12 7v10M7 9.5l10 5M7 14.5l10-5" stroke="white" strokeWidth="1"/>
        </svg>
      )
    },
    { 
      name: "Zoho", 
      category: "Business Suite",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <rect x="2" y="2" width="20" height="20" rx="4"/>
          <path d="M8 8h8l-8 8h8" stroke="white" strokeWidth="2" fill="none"/>
        </svg>
      )
    },
    { 
      name: "QuickBooks", 
      category: "Accounting",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <path d="M9 9h6v6H9V9z" fill="white"/>
          <path d="M7 7h2v2H7V7zM15 7h2v2h-2V7zM7 15h2v2H7v-2zM15 15h2v2h-2v-2z" fill="white"/>
        </svg>
      )
    },
    { 
      name: "Tally", 
      category: "Finance",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v2H8V8zm0 4h8v2H8v-2zm0 4h6v2H8v-2z"/>
        </svg>
      )
    }
  ];

  const aiTools = [
    { 
      name: "OpenAI", 
      category: "GPT-4 & APIs",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
          <path d="M12 6v12M6 12h12" stroke="white" strokeWidth="2"/>
        </svg>
      )
    },
    { 
      name: "Anthropic", 
      category: "Claude AI",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L22 20H2L12 2z"/>
          <path d="M12 8v8M8 16h8" stroke="white" strokeWidth="2"/>
        </svg>
      )
    },
    { 
      name: "Google AI", 
      category: "Machine Learning",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 2v20M2 12h20" stroke="white" strokeWidth="1.5"/>
          <circle cx="12" cy="12" r="6" fill="none" stroke="white" strokeWidth="1.5"/>
        </svg>
      )
    },
    { 
      name: "Custom ML", 
      category: "Predictive Analytics",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h18v18H3V3z"/>
          <path d="M7 7l10 10M17 7L7 17" stroke="white" strokeWidth="2"/>
        </svg>
      )
    },
    { 
      name: "Computer Vision", 
      category: "Document Processing",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <rect x="2" y="3" width="20" height="14" rx="2"/>
          <circle cx="8" cy="10" r="2" fill="white"/>
          <path d="M14 14l-3-3-2 2-3-3" stroke="white" strokeWidth="1.5" fill="none"/>
        </svg>
      )
    },
    { 
      name: "Azure AI", 
      category: "Cloud AI Services",
      logo: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 12l9-9 9 9-9 9-9-9z"/>
          <path d="M12 6v12M6 12h12" stroke="white" strokeWidth="1.5"/>
        </svg>
      )
    }
  ];

  return (
    <section className="section-alt">
      <div className="container">
        <div className="bg-muted/30 rounded-2xl p-8 border border-card-border">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Settings className="w-8 h-8 text-primary mr-3" />
              <h2 className="text-title mb-4">Enterprise-Grade Technology Stack</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We leverage cutting-edge platforms and AI tools to build robust, scalable systems 
              that integrate seamlessly with your existing infrastructure.
            </p>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="card-subtle">
            <h3 className="text-subheading mb-6 text-center">Development Platforms</h3>
            <div className="grid grid-cols-1 gap-4">
              {platforms.map((tech, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-background rounded-lg border border-card-border hover:border-primary/20 transition-colors group">
                  <div className="text-muted-foreground group-hover:text-primary transition-colors">
                    {tech.logo}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">{tech.name}</div>
                    <div className="text-sm text-muted-foreground">{tech.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card-subtle">
            <h3 className="text-subheading mb-6 text-center">Enterprise Integrations</h3>
            <div className="grid grid-cols-1 gap-4">
              {integrations.map((tech, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:border-purple-200 transition-colors group">
                  <div className="text-gray-600 group-hover:text-purple-600 transition-colors">
                    {tech.logo}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{tech.name}</div>
                    <div className="text-sm text-gray-500">{tech.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card-subtle">
            <h3 className="text-subheading mb-6 text-center">AI & Machine Learning</h3>
            <div className="grid grid-cols-1 gap-4">
              {aiTools.map((tech, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:border-purple-200 transition-colors group">
                  <div className="text-gray-600 group-hover:text-purple-600 transition-colors">
                    {tech.logo}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{tech.name}</div>
                    <div className="text-sm text-gray-500">{tech.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent border border-card-border rounded-full text-sm text-accent-foreground">
            <Settings className="w-4 h-4" />
            Custom integrations available for any system
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
