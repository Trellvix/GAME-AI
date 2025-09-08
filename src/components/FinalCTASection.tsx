
import { Clock, Shield, TrendingUp } from "lucide-react";

const FinalCTASection = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="card bg-gradient-to-br from-primary to-primary-hover text-primary-foreground text-center p-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Your business is too valuable to run on messy systems.
            </h2>
            
            <p className="text-lg mb-8 opacity-90">
              Let's build the AI-powered automation system that saves time, scales with you, 
              and grows your revenue while your competitors struggle with manual processes. 
              We follow data compliance standards and provide the highest level of data security.
            </p>
            

            
            <div className="flex items-center justify-center gap-8 pt-6 border-t border-primary-foreground border-opacity-20">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 opacity-75" />
                <div className="text-sm opacity-75">30-minute session</div>
              </div>
              <div className="w-px h-8 bg-primary-foreground opacity-20"></div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 opacity-75" />
                <div className="text-sm opacity-75">Zero commitment</div>
              </div>
              <div className="w-px h-8 bg-primary-foreground opacity-20"></div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 opacity-75" />
                <div className="text-sm opacity-75">Immediate actionable insights</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-2">3-6 Months</div>
              <div className="text-sm text-muted-foreground">To Full ROI</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-2">50-70%</div>
              <div className="text-sm text-muted-foreground">Efficiency Increase</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-2">200+</div>
              <div className="text-sm text-muted-foreground">Systems Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">AI Automation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
