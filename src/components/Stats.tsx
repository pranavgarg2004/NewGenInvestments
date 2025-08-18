import { Users, TrendingUp, Award, Clock } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Happy Clients",
      description: "Trusted by families across India"
    },
    {
      icon: TrendingUp,
      number: "₹1000+ Lakh",
      label: "Assets Under Management",
      description: "Growing wealth responsibly"
    },
    {
      icon: Clock,
      number: "5 Years",
      label: "of Trust & Experience",
      description: "Proven track record"
    },
    {
      icon: Award,
      number: "AMFI Registered",
      label: "ARN: 280099",
      description: "Regulated and compliant"
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-primary">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Your Trust, Our Identity
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Numbers that reflect our commitment to your financial success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="h-8 w-8 text-secondary-foreground" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-secondary mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-primary-foreground mb-2">
                {stat.label}
              </div>
              <div className="text-primary-foreground/80 text-sm">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;