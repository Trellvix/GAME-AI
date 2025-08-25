
import React from 'react';
import { ArrowRight, Zap, Shield, Users, CheckCircle, Play } from "lucide-react";
import Header from './Header';

const HeroSection = () => {
  return (
    <>
      <Header />
      <section id="hero" className="section bg-gradient-to-b from-background to-muted/20 pt-24">
      <div className="container">
        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="mb-3">
            <span className="badge mb-2 inline-block whitespace-nowrap flex-shrink-0">
              AI-Powered Business Automation
            </span>
          </div>
          
          <h1 className="text-title mb-8">
            Transform Your Business with
            <span className="block text-primary mt-2">Intelligent Automation</span>
          </h1>
          
          <p className="text-body mx-auto mb-12">
            Stop wasting time on repetitive tasks. Our custom AI systems eliminate manual work, 
            streamline operations, and scale your business automatically. Built for growing B2B companies.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a 
              href="https://cal.com/pranav-mahaveer/30min" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              <span>Start Free Consultation</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground mb-16">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>50+ Businesses Automated</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>70% Average Time Savings</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>4-Week Implementation</span>
            </div>
          </div>
        </div>
        
        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card-minimal text-center group">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Lightning Fast Setup</h3>
            <p className="text-muted-foreground">Get your automation system up and running in just 4-5 weeks with our proven methodology</p>
          </div>
          
          <div className="card-minimal text-center group">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Enterprise Security</h3>
            <p className="text-muted-foreground">Bank-level security with SOC 2 compliance and end-to-end encryption for your data</p>
          </div>
          
          <div className="card-minimal text-center group">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Proven Results</h3>
            <p className="text-muted-foreground">Join 200+ successful implementations across industries with measurable ROI</p>
          </div>
        </div>
      </div>
      </section>
    </>
  );
};

export default HeroSection;
