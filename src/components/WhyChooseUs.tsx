import { Heart, Shield, Users, Zap } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Heart,
      title: "Personalized Guidance",
      description: "Tailored mutual fund guidence for you, according to your goals and risk appetite.",
    },
    {
      icon: Shield,
      title: "Zero Additional Cost",
      description: "Access to a top-tier investment platform, with no extra charge for you.",
    },
    {
      icon: Users,
      title: "Expertise & Trust",
      description: "Guidance from experienced financial professionals, committed to your success.",
    },
    {
      icon: Zap,
      title: "Simplified Investing",
      description: "We make investing easy, transparent, and hassle-free.",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-primary">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Your Growth, Our Priority
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Why Choose New Gen Investments?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-6 group-hover:bg-secondary/90 transition-colors">
                <feature.icon className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;