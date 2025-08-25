
import { ArrowRight, Calendar, Download, Clock, Shield, TrendingUp } from "lucide-react";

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
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <a 
                href="https://cal.com/pranav-mahaveer/30min" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-background text-foreground text-base font-medium rounded-md border shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Your Free Discovery & Audit Call</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a 
                href="https://drive.google.com/drive/folders/11NSnwf9sZSRqBlFjBO1bIJNsx9ART_aV?usp=drive_link" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-primary-foreground text-base font-medium rounded-md border border-primary-foreground hover:bg-primary-foreground/10 transition-all duration-300 group"
              >
                <Download className="w-5 h-5" />
                <span>Download Case Studies</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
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
