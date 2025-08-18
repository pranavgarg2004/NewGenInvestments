import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <footer className="bg-charcoal text-off-white py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <img 
                src="/lovable-uploads/e29c4e70-b189-48d6-8622-9bc417cd3f5f.png" 
                alt="New Gen Investments" 
                className="h-13 w-14 mr-3"
              />
              <div>
                <h3 className="text-xl font-heading font-bold">New Gen Investments</h3>
                <p className="text-sm text-off-white/80">Expert Mutual Fund Guidance</p>
              </div>
            </div>
            <p className="text-off-white/80 max-w-md leading-relaxed mb-6">
              Empowering your financial journey with expert mutual fund guidance, 
              personalized planning, and zero additional costs. Your growth is our priority.
            </p>
            <p className="text-sm text-off-white/70">
              <strong>AMFI Registered Mutual Fund Distributor</strong>
              <br />
              ARN: 280099
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-off-white/80 hover:text-goldenrod transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-goldenrod mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-off-white/80 text-sm leading-relaxed">
                    A-28, Green Valley Colony,<br />
                    Swarg Ashram Road, Hapur, U.P (245101)
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-goldenrod mr-3 flex-shrink-0" />
                <a 
                  href="tel:+919997497160"
                  className="text-off-white/80 hover:text-goldenrod transition-colors duration-200"
                >
                  +91-9997497160
                </a>
              </div>
              
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-goldenrod mr-3 flex-shrink-0" />
                <a 
                  href="mailto:newgeninvest.india@gmail.com"
                  className="text-off-white/80 hover:text-goldenrod transition-colors duration-200 text-sm break-all"
                >
                  newgeninvest.india@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-off-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-off-white/70 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} New Gen Investments. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-off-white/70 hover:text-goldenrod transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-off-white/70 hover:text-goldenrod transition-colors duration-200">
                Terms & Conditions
              </a>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-xs text-off-white/60">
              Mutual fund investments are subject to market risks, read all scheme related documents carefully.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;