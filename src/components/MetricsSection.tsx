
import React from 'react';
import { Zap, Target, Rocket, DollarSign, TrendingUp, Clock, Users, BarChart3, CheckCircle, ArrowRight } from "lucide-react";

const MetricsSection = () => {
  const successMetrics = [
    {
      metric: "Process Efficiency",
      before: "Manual workflows taking 2-8 hours daily",
      after: "Automated processes running in minutes",
      improvement: "70% time reduction",
      savings: "$50K+ annually",
      icon: <Zap className="w-6 h-6" />,
      color: "bg-primary",
      bgColor: "bg-muted/30"
    },
    {
      metric: "Error Rates", 
      before: "5-15% manual data entry errors",
      after: "Less than 0.1% system errors",
      improvement: "99% accuracy improvement",
      savings: "$25K+ in error costs",
      icon: <Target className="w-6 h-6" />,
      color: "bg-primary",
      bgColor: "bg-muted/30"
    },
    {
      metric: "Response Times",
      before: "2-48 hours for customer queries",
      after: "Real-time automated responses", 
      improvement: "95% faster response",
      savings: "40+ hours/week",
      icon: <Rocket className="w-6 h-6" />,
      color: "bg-primary",
      bgColor: "bg-muted/30"
    },
    {
      metric: "Cost Savings",
      before: "$15K-75K monthly operational costs",
      after: "Streamlined operations with 60% less overhead",
      improvement: "40-60% cost reduction",
      savings: "$180K-$540K annually",
      icon: <DollarSign className="w-6 h-6" />,
      color: "bg-purple-500",
      bgColor: "bg-purple-50"
    }
  ];

  const realResults = [
    {
      company: "Manufacturing Company",
      industry: "B2B Manufacturing",
      result: "Reduced order processing time from 4 hours to 15 minutes",
      impact: "$300K annual savings"
    },
    {
      company: "SaaS Startup",
      industry: "Technology",
      result: "Automated customer onboarding reduced churn by 35%",
      impact: "$150K additional ARR"
    },
    {
      company: "Professional Services",
      industry: "Consulting",
      result: "Streamlined project management increased capacity by 50%",
      impact: "$200K revenue increase"
    }
  ];

  const kpiCategories = [
    {
      category: "Operational Excellence",
      icon: <BarChart3 className="w-5 h-5" />,
      color: "text-primary",
      bgColor: "bg-muted/30",
      metrics: [
        "Processing time per transaction (avg. 75% reduction)",
        "Error rate & quality metrics (99%+ accuracy)", 
        "Resource utilization rates (40% improvement)",
        "Workflow completion rates (95%+ automation)"
      ]
    },
    {
      category: "Financial Impact",
      icon: <DollarSign className="w-5 h-5" />,
      color: "text-primary",
      bgColor: "bg-muted/30",
      metrics: [
        "Cost per transaction (50-70% reduction)",
        "Monthly operational savings ($10K-$50K+)",
        "Revenue per employee (25-40% increase)",
        "Return on investment (300-500% in Year 1)"
      ]
    },
    {
      category: "Customer Experience", 
      icon: <Users className="w-5 h-5" />,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      metrics: [
        "Response time to inquiries (real-time)",
        "Customer satisfaction scores (90%+ rating)",
        "Service delivery accuracy (99.9% uptime)",
        "Issue resolution time (80% faster)"
      ]
    },
    {
      category: "Scalable Growth",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "text-primary",
      bgColor: "bg-muted/30",
      metrics: [
        "System scalability (handles 10x volume)",
        "User adoption rates (95%+ team adoption)",
        "Feature utilization (80%+ active usage)",
        "Process optimization (continuous improvement)"
      ]
    }
  ];

  const guaranteedOutcomes = [
    {
      icon: <Clock className="w-5 h-5" />,
      title: "3-6 Months",
      subtitle: "to Full ROI",
      description: "Guaranteed payback period"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "40-70%",
      subtitle: "Efficiency Gain",
      description: "Measurable productivity boost"
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      title: "24/7",
      subtitle: "System Monitoring",
      description: "Proactive performance tracking"
    },
    {
      icon: <DollarSign className="w-5 h-5" />,
      title: "$100K+",
      subtitle: "Average Savings",
      description: "First-year cost reduction"
    }
  ];

  return (
    <section className="section-alt">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted/30 text-primary rounded-full text-sm font-medium mb-6">
          <BarChart3 className="w-4 h-4" />
          <span>Performance Analytics</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          <span className="text-primary">Measurable</span> Success Stories
        </h2>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Don't just take our word for it. Every implementation comes with detailed before/after analysis, 
            real-time performance dashboards, and <strong>guaranteed ROI within 6 months</strong>.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {successMetrics.map((metric, index) => (
            <div key={index} className={`${metric.bgColor} rounded-2xl p-8 border border-card-border hover:shadow-lg transition-all duration-300`}>
              <div className="flex items-start gap-6">
                <div className={`${metric.color} text-primary-foreground p-3 rounded-xl shadow-lg`}>
                  {metric.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-4">{metric.metric}</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="bg-background/70 rounded-lg p-4">
                      <div className="text-sm font-medium text-muted-foreground mb-1">Before:</div>
                      <div className="text-foreground font-medium">{metric.before}</div>
                    </div>
                    <div className="flex justify-center">
                      <ArrowRight className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div className="bg-background/70 rounded-lg p-4">
                      <div className="text-sm font-medium text-muted-foreground mb-1">After:</div>
                      <div className="text-primary font-medium">{metric.after}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-background rounded-lg border border-card-border">
                      <div className="font-bold text-foreground text-lg">{metric.improvement}</div>
                      <div className="text-xs text-muted-foreground">Improvement</div>
                    </div>
                    <div className="text-center p-3 bg-background rounded-lg border border-card-border">
                      <div className="font-bold text-primary text-lg">{metric.savings}</div>
                      <div className="text-xs text-muted-foreground">Value Created</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Real Client Results */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground text-center mb-8">Real Client Success Stories</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {realResults.map((result, index) => (
            <div key={index} className="bg-background rounded-xl p-6 border border-card-border hover:border-primary/30 transition-colors">
              <div className="text-sm font-medium text-primary mb-2">{result.industry}</div>
              <h4 className="text-lg font-semibold text-foreground mb-3">{result.company}</h4>
              <p className="text-muted-foreground mb-4 leading-relaxed">{result.result}</p>
              <div className="bg-muted/30 rounded-lg p-3 border border-card-border">
                <div className="text-primary font-bold">{result.impact}</div>
              </div>
            </div>
          ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {kpiCategories.map((category, index) => (
            <div key={index} className={`${category.bgColor} rounded-xl p-6 border border-gray-200 hover:border-gray-300 transition-colors`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{category.category}</h3>
              </div>
              <ul className="space-y-3">
                {category.metrics.map((metric, metricIndex) => (
                  <li key={metricIndex} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm leading-relaxed">{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="bg-card border border-card-border rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              What You Can Expect
            </h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              These aren't just promises – they're guaranteed outcomes backed by our track record.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {guaranteedOutcomes.map((outcome, index) => (
              <div key={index} className="text-center">
                <div className="bg-background/50 backdrop-blur-sm rounded-xl p-6 border border-card-border hover:bg-background/80 transition-colors">
                  <div className="text-primary mb-3 flex justify-center">
                    {outcome.icon}
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                    {outcome.title}
                  </div>
                  <div className="text-sm font-semibold text-muted-foreground mb-2">
                    {outcome.subtitle}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {outcome.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm">
              <strong className="text-foreground">Performance Guarantee:</strong> If you don't achieve these results within 6 months, we'll continue working at no additional cost.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
