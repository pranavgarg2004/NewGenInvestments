import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      value: "+91-9997497160",
      description: "Call us for immediate assistance",
    },
    {
      icon: Mail,
      title: "Email",
      value: "newgeninvest.india@gmail.com",
      description: "Send us your queries anytime",
    },
    {
      icon: MapPin,
      title: "Address",
      value: "A-28, Green Valley Colony, Swarg Ashram Road, Hapur, U.P (245101)",
      description: "Visit our office",
    },
    {
      icon: Clock,
      title: "Office Hours",
      value: "Mon - Sat: 9:00 AM - 6:00 PM",
      description: "Sunday: By appointment only",
    },
  ];

  const handleConsultation = () => {
    window.open('tel:+919997497160', '_self');
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Start Your Financial Journey Today!
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Connect with us for a personalized consultation and take the first step towards your financial goals.
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <Card key={index} className="card-soft text-center h-full">
              <CardHeader className="pb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
                  <info.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-heading font-semibold text-foreground">
                  {info.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="font-medium text-foreground mb-2">
                  {info.value}
                </p>
                <CardDescription className="text-muted-foreground text-sm">
                  {info.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-primary rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Grow Your Wealth?
          </h3>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have achieved their financial goals with our expert guidance. 
            Your journey to financial freedom starts with a single call.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="btn-secondary text-lg px-8 py-4"
              onClick={handleConsultation}
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now: +91-9997497160
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-4 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={() => window.open('mailto:newgeninvest.india@gmail.com', '_self')}
            >
              <Mail className="mr-2 h-5 w-5" />
              Send Email
            </Button>
          </div>
        </div>

        {/* Additional Trust Elements */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            <strong>AMFI Registered Mutual Fund Distributor</strong> | ARN: 280099
          </p>
          <p className="text-xs text-muted-foreground">
            New Gen Investments is committed to providing transparent, regulated, and client-centric financial services.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;