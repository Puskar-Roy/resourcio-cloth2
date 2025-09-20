import { Button } from "@/components/ui/button";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-saree.jpg";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open(
      "https://wa.me/918972867139?text=Hello, I'm interested in your beautiful collection!",
      "_blank"
    );
  };

  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-floral opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                Authentic
                <span className="block text-accent font-script text-3xl md:text-4xl lg:text-5xl mt-2">
                  Traditional Wear
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                From our village to your wardrobe - discover handpicked sarees,
                kurtis, and ethnic wear that celebrates tradition with modern
                comfort.
              </p>
              <p className="font-script text-2xl text-accent">
                "Grace Woven in Every Thread"
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop">
                <Button size="lg" className="btn-gradient w-full sm:w-auto">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop Collection
                </Button>
              </Link>

              <Button
                size="lg"
                onClick={handleWhatsAppClick}
                className="whatsapp-green text-white font-semibold shadow-lg w-full sm:w-auto animate-pulse"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Order via WhatsApp
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-border justify-center lg:justify-start">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-sm text-muted-foreground">
                  Authentic Quality
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-sm text-muted-foreground">
                  Fast Delivery
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-sm text-muted-foreground">
                  Affordable Prices
                </span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={heroImage}
                alt="Beautiful woman in traditional saree showcasing Resourcio's collection"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
