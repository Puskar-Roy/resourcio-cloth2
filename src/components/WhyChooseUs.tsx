import { Shield, Heart, Truck, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Heart,
      title: "Authentic Quality",
      description:
        "Handpicked fabrics and traditional craftsmanship ensure every piece meets our high standards",
    },
    {
      icon: Shield,
      title: "Affordable Prices",
      description:
        "Direct from village to customer pricing without middleman markups",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description:
        "Quick and secure shipping to bring your chosen pieces to your doorstep",
    },
    {
      icon: MessageCircle,
      title: "Personal Service",
      description:
        "WhatsApp support for personalized assistance and styling guidance",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            Why Choose Resourcio?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the perfect blend of tradition and convenience with our
            authentic ethnic wear
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-border hover:border-accent/50 transition-all duration-300 animate-fade-in text-center"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-colors duration-300">
                  <feature.icon className="h-8 w-8 text-accent" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 animate-scale-in">
          <div className="inline-block bg-muted/50 rounded-2xl p-8 max-w-2xl">
            <h3 className="font-display text-2xl font-semibold text-primary mb-3">
              Ready to Discover Your Perfect Style?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of satisfied customers who trust Resourcio for
              their ethnic wear needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/918972867139?text=Hello, I'd like to know more about your collection!"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#25D366] text-white rounded-lg hover:bg-[#128C7E] transition-colors duration-300"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat with Us
              </a>
              <a
                href="tel:+918972867139"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300"
              >
                Call Now: +91 8972867139
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
