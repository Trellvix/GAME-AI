
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How long does a typical implementation take?",
      answer: "Implementation timelines vary based on complexity. Core systems take 4-6 weeks, advanced platforms 6-10 weeks, and enterprise ecosystems 10-16 weeks. We provide detailed timelines during the discovery phase."
    },
    {
      question: "Do you work with existing ERP and CRM systems?",
      answer: "Absolutely. We specialize in integrating with existing systems like SAP, Salesforce, HubSpot, QuickBooks, and many others. Our goal is to enhance your current infrastructure, not replace it entirely."
    },
    {
      question: "What ongoing support is included?",
      answer: "All packages include ongoing care with bug fixes, updates, monitoring, and support. Higher tiers include proactive optimization, new feature development, and dedicated account management."
    },
    {
      question: "Can the systems scale as our business grows?",
      answer: "Yes, scalability is built into every system we design. Our architecture supports growth in users, data volume, and complexity. We also provide upgrade paths as your needs evolve."
    },
    {
      question: "How do you ensure data security and compliance?",
      answer: "We implement enterprise-grade security including encryption, access controls, audit trails, and compliance frameworks (GDPR, SOC 2, industry-specific requirements)."
    },
    {
      question: "What if our processes are very unique?",
      answer: "We specialize in custom solutions. Every system is tailored to your specific workflows, industry requirements, and business rules. No cookie-cutter templates."
    },
    {
      question: "How do you measure ROI and success?",
      answer: "We establish baseline metrics during discovery and track improvements in efficiency, cost savings, error reduction, and revenue impact. Most clients see positive ROI within 3-6 months."
    },
    {
      question: "Do you provide training for our team?",
      answer: "Yes, comprehensive training is included in all packages. This includes user training, admin training, and documentation. We ensure your team is fully equipped to use and maintain the systems."
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-title mb-4">Frequently Asked Questions</h2>
          <p className="text-body max-w-3xl mx-auto">
            Common questions about our automation systems, implementation process, 
            and ongoing support. Don't see your question? Book a discovery call.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-purple-200 transition-colors">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  <div className="flex-shrink-0 text-purple-600">
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-muted/30 p-8 rounded-xl border border-card-border">
               <div className="flex items-center justify-center mb-4">
                 <MessageCircle className="w-8 h-8 text-primary" />
               </div>
               <h3 className="text-xl font-semibold text-foreground mb-4">
                 Still Have Questions?
               </h3>
               <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                 Schedule a free consultation to discuss your specific requirements and get personalized answers from our automation experts.
               </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://cal.com/pranav-mahaveer/30min" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Schedule Free Consultation
                </a>
                <a 
                  href="mailto:contact@gameops.ai" 
                  className="btn-secondary"
                >
                  Email Us Directly
                </a>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
