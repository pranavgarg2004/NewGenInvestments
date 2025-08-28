import { Target, Shield, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Users,
      title: "Client-Centricity",
      description: "Your needs first. Every decision in your best interest.",
    },
    {
      icon: Shield,
      title: "Transparency",
      description: "Everything clear and simple. No hidden charges, no hidden agenda.",
    },
    {
      icon: Target,
      title: "Integrity",
      description: "Honesty and ethics are the foundation of all our work.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Growth",
      description: "We learn ourselves and help you grow too.",
    },
  ];

  return (
    <section id="about" className="py-16 lg:py-24">
      {/* Hero/Banner Section */}
      <div className="bg-gradient-primary py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-6 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4">
            New Gen Investments: Your Partner in Financial Growth
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Our Story, Our Vision, Your Success
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6">
        {/* Our Story Section */}
        <div className="py-16 lg:py-20 bg-primary rounded-3xl my-16">
          <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-8">
              Our Story <br />
               A Foundation of Trust and Growth
            </h2>
            <p className="text-lg lg:text-xl text-primary-foreground/90 leading-relaxed">
              New Gen Investments started with a simple vision to help every individual make smart financial decisions. 
              We observed that many people are hesitant to step into the world of mutual funds or don't receive proper guidance. 
              Our aim is to fill this gap and provide you with a platform where you can invest with expert guidance, at no extra cost. 
              In the last 5 years, we have helped over 500 clients achieve their financial goals, and managed ₹1000+ Lakh AUM. 
              This journey is a symbol of your trust and our dedication.
            </p>
          </div>
        </div>

        {/* Vision & Mission Section */}
        <div className="py-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-8">
              Our Vision and Mission
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <Card className="card-elevated h-full">
              <CardHeader className="text-center pb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-4 mx-auto">
                  <Target className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl font-heading font-bold text-foreground">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower every Indian financially, where smart investing is accessible to all.
                </p>
              </CardContent>
            </Card>

            <Card className="card-elevated h-full">
              <CardHeader className="text-center pb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-4 mx-auto">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl font-heading font-bold text-foreground">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To provide our clients with personalized, transparent, and zero-cost mutual fund solutions, 
                  so they can achieve their financial goals with confidence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="py-16 lg:py-20 bg-primary rounded-3xl">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground text-center mb-16">
              Our Values: What Defines Us
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-6">
                    <value.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-primary-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Trust Us Section */}
        <div className="py-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-8">
              Why Trust Us?
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">New Gen Investments is an AMFI Registered Mutual Fund Distributor </strong>, 
                assuring you of safe and regulated investments.
              </p>
              <p>
                Our 5 years of experience and 500+ satisfied clients are proof of how much we value your financial journey.
              </p>
              <p>
                We provide you access to a top-tier investment platform at zero additional cost, ensuring no extra burden on your returns.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center py-16">
          <h3 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-4">
            Start Your Financial Journey Today!
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with us for a personalized consultation.
          </p>
          <Button 
            size="lg" 
            className="btn-secondary text-lg px-8 py-4"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your Journey
          </Button>
        </div>
      </div>
    </section>
  );
};

export default About;