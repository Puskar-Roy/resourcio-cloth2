import { MessageCircle, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Contact = () => {
  const handleWhatsAppClick = () => {
    window.open(
      "https://wa.me/918972867139?text=Hello, I'd like to know more about your collection!",
      "_blank"
    );
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your message! We'll get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to help you find the perfect ethnic wear. Reach out to
              us through any of these channels
            </p>
          </div>
        </section>

        {/* Contact Information & Form */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="animate-slide-up">
                  <h2 className="font-display text-2xl font-semibold text-primary mb-6">
                    Contact Information
                  </h2>
                  <div className="space-y-6">
                    <Card className="border-border">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                            <Phone className="h-6 w-6 text-accent" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-primary mb-1">
                              Phone
                            </h3>
                            <p className="text-muted-foreground mb-2">
                              +91 98490 74824
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Mon-Sat: 9 AM - 8 PM
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center">
                            <MessageCircle className="h-6 w-6 text-[#25D366]" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-primary mb-1">
                              WhatsApp
                            </h3>
                            <p className="text-muted-foreground mb-2">
                              Quick Response
                            </p>
                            <Button
                              onClick={handleWhatsAppClick}
                              className="whatsapp-green hover:whatsapp-green/90"
                              size="sm"
                            >
                              Start Chat
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <Mail className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-primary mb-1">
                              Email
                            </h3>
                            <p className="text-muted-foreground">
                              contact@resourcio.in
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                            <MapPin className="h-6 w-6 text-success" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-primary mb-1">
                              Store Location
                            </h3>
                            <p className="text-muted-foreground">
                              Village Store
                            </p>
                            <p className="text-muted-foreground">
                              Kolkata, West Bengal, India
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Business Hours */}
                <Card className="border-border animate-fade-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-accent" />
                      Business Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Saturday</span>
                      <span className="font-medium">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-medium">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-3">
                      WhatsApp support available 24/7 for urgent inquiries
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card className="border-border animate-scale-in">
                <CardHeader>
                  <CardTitle className="font-display text-2xl text-primary">
                    Send us a Message
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24
                    hours
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-foreground"
                        >
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="text-sm font-medium text-foreground"
                        >
                          Phone Number *
                        </label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Your phone number"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-foreground"
                      >
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="text-sm font-medium text-foreground"
                      >
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        placeholder="What can we help you with?"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-foreground"
                      >
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell us more about your requirements..."
                        rows={5}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Preferred Contact Method
                      </label>
                      <div className="flex flex-wrap gap-3">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="contact-method"
                            value="whatsapp"
                            className="text-primary"
                          />
                          <span className="text-sm">WhatsApp</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="contact-method"
                            value="phone"
                            className="text-primary"
                          />
                          <span className="text-sm">Phone Call</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="contact-method"
                            value="email"
                            className="text-primary"
                          />
                          <span className="text-sm">Email</span>
                        </label>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full btn-gradient"
                      size="lg"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-2xl font-semibold text-primary mb-8">
              Need Immediate Assistance?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleWhatsAppClick}
                className="whatsapp-green hover:whatsapp-green/90"
                size="lg"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us Now
              </Button>
              <Button
                onClick={() => window.open("tel:+918972867139")}
                variant="outline"
                size="lg"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call: +91 98490 74824
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
