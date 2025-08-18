import { TrendingUp, Target, Home, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: "Mutual Fund Guidence",
      description: "Choose the right mutual fund, reach your goals.",
      details: "Expert guidance in selecting the best mutual funds based on your risk profile and financial objectives.",
    },
    {
      icon: Target,
      title: "Financial Planning",
      description: "Plan your financial future, systematically.",
      details: "Comprehensive financial planning to help you achieve long-term financial security and independence.",
    },
    {
      icon: Home,
      title: "Goal-Based Investing",
      description: "Fulfill your dreams with investments – home, higher education, retirement, children marriage.",
      details: "Structured investment plans tailored to your specific life goals and timelines.",
    },
    {
      icon: GraduationCap,
      title: "Wealth Management",
      description: "Grow and preserve your wealth with expert strategies.",
      details: "Advanced wealth management solutions for high-net-worth individuals and families.",
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive financial solutions tailored to your unique journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="card-elevated group cursor-pointer h-full flex flex-col"
            >
              <CardHeader className="text-center pb-6 flex-shrink-0">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors mx-auto">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg lg:text-xl font-heading font-semibold text-foreground mb-3 min-h-[3rem] flex items-center justify-center">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-primary font-medium text-sm lg:text-base leading-relaxed min-h-[2.5rem] flex items-center justify-center px-2">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex-grow flex items-start">
                <p className="text-muted-foreground text-sm lg:text-base leading-relaxed text-center px-2">
                  {service.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;