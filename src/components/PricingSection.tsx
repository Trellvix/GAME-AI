
import { Check, ArrowRight, Zap, Shield, Users } from "lucide-react";

const PricingSection = () => {
  return (
    <section className="section-alt">
      <div className="container">
        <div className="text-center mb-20">
          <h2 className="text-heading mb-6">Simple, Transparent Pricing</h2>
          <p className="text-body mx-auto">
            Choose the perfect automation package for your business size and needs. 
            All packages include full implementation, training, and ongoing support.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Starter Package */}
          <div className="card group hover:shadow-lg transition-all duration-300">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Starter</h3>
                  <p className="text-sm text-muted-foreground">Perfect for small teams</p>
                </div>
              </div>
              <div className="badge-outline mb-4">10-50 employees</div>
            </div>
            
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold text-foreground">$2,500</span>
                <span className="text-muted-foreground">one-time</span>
              </div>
              <p className="text-sm text-muted-foreground">4-5 weeks delivery</p>
            </div>
            
            <ul className="feature-list mb-8">
              <li><Check className="check-icon" />2-3 core workflows automated</li>
              <li><Check className="check-icon" />Operations dashboard</li>
              <li><Check className="check-icon" />Email & WhatsApp notifications</li>
              <li><Check className="check-icon" />Task tracking system</li>
              <li><Check className="check-icon" />Basic analytics</li>
              <li><Check className="check-icon" />Team training included</li>
            </ul>
            
            <div className="mt-auto">
              <div className="text-center mb-4">
                <span className="text-sm text-muted-foreground">Ongoing support: </span>
                <span className="font-semibold text-primary">$100/month</span>
              </div>
              <button className="btn-secondary w-full group">
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          
          {/* Professional Package - Most Popular */}
          <div className="card group hover:shadow-lg transition-all duration-300 relative border-primary/50">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="badge bg-primary text-primary-foreground">Most Popular</span>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Professional</h3>
                  <p className="text-sm text-muted-foreground">For growing businesses</p>
                </div>
              </div>
              <div className="badge-outline mb-4">50-200 employees</div>
            </div>
            
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold text-foreground">$10,000</span>
                <span className="text-muted-foreground">one-time</span>
              </div>
              <p className="text-sm text-muted-foreground">6-8 weeks delivery</p>
            </div>
            
            <ul className="feature-list mb-8">
              <li><Check className="check-icon" />Comprehensive internal tool</li>
              <li><Check className="check-icon" />5-7 advanced workflows</li>
              <li><Check className="check-icon" />Multi-stakeholder notifications</li>
              <li><Check className="check-icon" />Analytics dashboard with KPIs</li>
              <li><Check className="check-icon" />Custom ERP/CRM integration</li>
              <li><Check className="check-icon" />AI-powered insights</li>
              <li><Check className="check-icon" />Full team training program</li>
              <li><Check className="check-icon" />Mobile-responsive design</li>
            </ul>
            
            <div className="mt-auto">
              <div className="text-center mb-4">
                <span className="text-sm text-muted-foreground">Ongoing support: </span>
                <span className="font-semibold text-primary">$250/month</span>
              </div>
              <button className="btn-primary w-full group">
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          
          {/* Enterprise Package */}
          <div className="card group hover:shadow-lg transition-all duration-300">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Enterprise</h3>
                  <p className="text-sm text-muted-foreground">Complete ecosystem</p>
                </div>
              </div>
              <div className="badge-outline mb-4">200+ employees</div>
            </div>
            
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold text-foreground">$25,000</span>
                <span className="text-muted-foreground">one-time</span>
              </div>
              <p className="text-sm text-muted-foreground">10-12 weeks delivery</p>
            </div>
            
            <ul className="feature-list mb-8">
              <li><Check className="check-icon" />Complete custom platform</li>
              <li><Check className="check-icon" />10+ advanced workflows</li>
              <li><Check className="check-icon" />Dedicated automation engineers</li>
              <li><Check className="check-icon" />Multiple system integrations</li>
              <li><Check className="check-icon" />AI forecasting & predictions</li>
              <li><Check className="check-icon" />Leadership dashboards</li>
              <li><Check className="check-icon" />Multi-location management</li>
              <li><Check className="check-icon" />White-label client portals</li>
            </ul>
            
            <div className="mt-auto">
              <div className="text-center mb-4">
                <span className="text-sm text-muted-foreground">Ongoing support: </span>
                <span className="font-semibold text-primary">$500/month</span>
              </div>
              <button className="btn-secondary w-full group">
                <span>Contact Sales</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center space-y-8">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Transform Your Operations?
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Join 200+ businesses that have streamlined their operations with our automation solutions.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://cal.com/pranav-mahaveer/30min" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary text-lg px-8 py-4 group"
            >
              <span>Schedule Free Consultation</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="btn-secondary text-lg px-8 py-4">
              View Case Studies
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">4-12 weeks</div>
              <div className="text-sm text-muted-foreground">Implementation timeline</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Ongoing support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">200+</div>
              <div className="text-sm text-muted-foreground">Successful implementations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
