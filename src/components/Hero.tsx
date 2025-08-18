import { useState } from "react";
import { ArrowRight, Target, FileText, TrendingUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const [isAnimating, setIsAnimating] = useState(false);

  const animationSteps = [
    { icon: Target, text: "Discover Your Goals", delay: 0 },
    { icon: FileText, text: "Get a Personalized Plan", delay: 500 },
    { icon: TrendingUp, text: "Invest Smartly", delay: 1000 },
    { icon: Star, text: "Achieve Your Dreams", delay: 1500 },
  ];

  const handleStartJourney = () => {
    setIsAnimating(true);
    setTimeout(() => {
      // Navigate to consultation form/page
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setIsAnimating(false);
    }, 2500);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/10">
      {/* Clean gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-secondary/10"></div>

      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-foreground">
          {/* Main Headline */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-bold mb-4 sm:mb-6 fade-in px-2 sm:px-4">
            Expert Mutual Fund Guidance for Your{" "}
            <span className="text-secondary">Financial Journey</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-6 sm:mb-8 text-muted-foreground max-w-3xl mx-auto slide-up px-2 sm:px-4">
            Unlock Your Wealth Potential with Personalized Mutual Fund Choices and Zero Additional Costs
          </p>

          {/* Single CTA Button */}
          <div className="flex justify-center mb-8 sm:mb-12 slide-up">
            <Button 
              variant="outline" 
              size="lg" 
              className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Our Services
            </Button>
          </div>

          {/* Journey Animation */}
          {isAnimating && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-6 text-primary-foreground">
                Your Investment Journey
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {animationSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center p-4 rounded-lg bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 transform transition-all duration-500 ${
                      isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ 
                      transitionDelay: `${step.delay}ms`,
                      animationDelay: `${step.delay}ms`
                    }}
                  >
                    <step.icon className="h-8 w-8 text-secondary mb-3" />
                    <p className="text-sm font-medium text-primary-foreground text-center">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16 slide-up px-2">
            <div className="text-center p-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary mb-2">500+</div>
              <div className="text-sm sm:text-base text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center p-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary mb-2">₹1000+ Lakh</div>
              <div className="text-sm sm:text-base text-muted-foreground">Assets Under Management</div>
            </div>
            <div className="text-center p-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary mb-2">5 Years</div>
              <div className="text-sm sm:text-base text-muted-foreground">of Trust & Growth</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;