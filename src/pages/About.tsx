import { Heart, Users, Award, Truck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-saree.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Quality Craftsmanship",
      description:
        "Every piece is carefully selected and inspected to ensure the highest quality standards",
    },
    {
      icon: Users,
      title: "Community Support",
      description:
        "Supporting local artisans and traditional craft communities through fair partnerships",
    },
    {
      icon: Award,
      title: "Authentic Designs",
      description:
        "Preserving traditional patterns and techniques while meeting modern style preferences",
    },
    {
      icon: Truck,
      title: "Customer Satisfaction",
      description:
        "Committed to delivering exceptional service and ensuring every customer feels valued",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-slide-up">
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary">
                  Our Story
                </h1>
                <p className="font-script text-2xl text-accent">
                  "From Village Roots to Your Wardrobe"
                </p>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Resourcio began as a small village store with a simple
                    mission: to share the beauty of authentic Indian ethnic wear
                    with women everywhere. What started as a local boutique has
                    grown into a trusted name for quality, affordability, and
                    traditional craftsmanship.
                  </p>
                  <p>
                    Our founder's passion for preserving traditional textile
                    arts while making them accessible to modern women drives
                    everything we do. Every saree, kurti, and piece in our
                    collection tells a story of heritage, quality, and care.
                  </p>
                </div>
              </div>

              <div className="relative animate-fade-in">
                <img
                  src={heroImage}
                  alt="Traditional Indian clothing showcase"
                  className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-4 shadow-lg">
                  <p className="font-display text-lg font-semibold">5+ Years</p>
                  <p className="text-sm opacity-90">Serving Quality</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="border-border animate-scale-in">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-primary">
                    Our Mission
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower women through beautiful, authentic ethnic wear
                    that celebrates tradition while embracing modern
                    convenience. We believe every woman deserves to feel
                    graceful and confident in clothing that honors her heritage.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-border animate-scale-in"
                style={{ animationDelay: "0.2s" }}
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-primary">
                    Our Vision
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the most trusted destination for authentic ethnic
                    wear, bridging the gap between traditional craftsmanship and
                    modern shopping experiences. We envision a world where
                    cultural fashion is accessible to all.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do at Resourcio
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="border-border hover:border-accent/50 transition-all duration-300 animate-fade-in text-center"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full">
                      <value.icon className="h-8 w-8 text-accent" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-semibold text-primary">
                        {value.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Behind the Scenes */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
                Behind the Scenes
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A glimpse into our process of bringing you the finest ethnic
                wear
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-border animate-scale-in">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                    1
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary">
                    Careful Sourcing
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    We personally visit fabric mills and artisan communities to
                    source the finest materials and designs for our collection.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-border animate-scale-in"
                style={{ animationDelay: "0.1s" }}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                    2
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary">
                    Quality Check
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Every piece undergoes rigorous quality inspection to ensure
                    it meets our high standards before joining our collection.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-border animate-scale-in"
                style={{ animationDelay: "0.2s" }}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-success text-success-foreground rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                    3
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary">
                    Careful Packaging
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Each order is lovingly packed with care instructions and
                    delivered safely to ensure it reaches you in perfect
                    condition.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Join Our Family
              </h2>
              <p className="text-lg opacity-90">
                Become part of the Resourcio community and discover the perfect
                blend of tradition and style.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link to="/shop">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Shop Collection
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
