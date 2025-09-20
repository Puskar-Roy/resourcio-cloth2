import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import kurtiImage from "@/assets/kurti-collection.jpg";
import sareeImage from "@/assets/saree-collection.jpg";
import nightieImage from "@/assets/nightie-collection.jpg";
import dailyWearImage from "@/assets/daily-wear-collection.jpg";

const FeaturedCategories = () => {
  const categories = [
    {
      id: 1,
      name: "Sarees",
      description: "Traditional handwoven sarees",
      image: sareeImage,
      itemCount: "50+ Designs",
      href: "/shop?category=sarees",
    },
    {
      id: 2,
      name: "Kurtis",
      description: "Modern ethnic kurtis",
      image: kurtiImage,
      itemCount: "30+ Styles",
      href: "/shop?category=kurtis",
    },
    {
      id: 3,
      name: "Nighties",
      description: "Comfortable sleepwear",
      image: nightieImage,
      itemCount: "25+ Options",
      href: "/shop?category=nighties",
    },
    {
      id: 4,
      name: "Daily Wear",
      description: "Casual ethnic outfits",
      image: dailyWearImage,
      itemCount: "40+ Pieces",
      href: "/shop?category=daily-wear",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated collection of authentic ethnic wear
            for every occasion
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card
              key={category.id}
              className="group product-card border-border hover:border-primary/20 overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={category.image}
                    alt={`${category.name} collection at Resourcio`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Item Count Badge */}
                  <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                    {category.itemCount}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {category.description}
                    </p>
                  </div>

                  <Link to={category.href}>
                    <Button
                      variant="ghost"
                      className="w-full justify-between group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    >
                      View Collection
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/shop">
            <Button size="lg" className="btn-gold">
              View All Collections
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
