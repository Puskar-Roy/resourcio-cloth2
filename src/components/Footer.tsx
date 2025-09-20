import { Link } from "react-router-dom";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open(
      "https://wa.me/918972867139?text=Hello, I'd like to know more about your collection!",
      "_blank"
    );
  };

  const handleInstagramClick = () => {
    window.open("https://instagram.com/arunavastralayam", "_blank");
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div>
              <h3 className="font-display text-2xl font-bold mb-2">
                Resourcio
              </h3>
              <p className="font-script text-accent text-lg">
                Grace Woven in Every Thread
              </p>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Your trusted destination for authentic ethnic wear. From our
              village store to your doorstep, we bring you the finest collection
              of sarees, kurtis, and traditional clothing.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleWhatsAppClick}
                className="hover:bg-primary-foreground/10"
              >
                <MessageCircle className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleInstagramClick}
                className="hover:bg-primary-foreground/10"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary-foreground/10"
              >
                <Facebook className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link
                to="/about"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                About Us
              </Link>
              <Link
                to="/shop"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                Shop Collection
              </Link>
              <Link
                to="/how-to-order"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                How to Order
              </Link>
              <Link
                to="/contact"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 mt-0.5 text-accent" />
                <div>
                  <p>+91 98490 74824</p>
                  <p className="text-primary-foreground/80">
                    Mon-Sat: 9 AM - 8 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MessageCircle className="h-4 w-4 mt-0.5 text-accent" />
                <div>
                  <p>WhatsApp Orders</p>
                  <p className="text-primary-foreground/80">Quick Response</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 mt-0.5 text-accent" />
                <p>contact@resourcio.in</p>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-0.5 text-accent" />
                <div>
                  <p>Village Store Location</p>
                  <p className="text-primary-foreground/80">
                    Kolkata, West Bengal, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Stay Updated</h4>
            <p className="text-primary-foreground/80 text-sm">
              Subscribe to get updates on new arrivals and exclusive offers
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
              />
              <Button
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                size="sm"
              >
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-primary-foreground/60">
              Get exclusive offers and stay updated with our latest collection
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap gap-4 text-xs text-primary-foreground/80">
              <Link
                to="/privacy"
                className="hover:text-primary-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="hover:text-primary-foreground transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                to="/returns"
                className="hover:text-primary-foreground transition-colors"
              >
                Return Policy
              </Link>
              <Link
                to="/shipping"
                className="hover:text-primary-foreground transition-colors"
              >
                Shipping Info
              </Link>
            </div>
            <p className="text-xs text-primary-foreground/80">
              © 2024 Resourcio. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
