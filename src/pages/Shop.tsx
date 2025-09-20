import { useState } from "react";
import { Search, Filter, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import elegantSilkSaree from "@/assets/elegant-silk-saree.jpg";
import cottonKurtiSet from "@/assets/cotton-kurti-set.jpg";
import comfortableNightie from "@/assets/comfortable-nightie.jpg";
import dailyWearKurti from "@/assets/daily-wear-kurti.jpg";
import designerSaree from "@/assets/designer-saree.jpg";
import embroideredKurti from "@/assets/embroidered-kurti.jpg";

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "All Items", count: 145 },
    { id: "sarees", name: "Sarees", count: 50 },
    { id: "kurtis", name: "Kurtis", count: 30 },
    { id: "nighties", name: "Nighties", count: 25 },
    { id: "daily-wear", name: "Daily Wear", count: 40 },
  ];

  const products = [
    {
      id: "AV-001",
      name: "Elegant Silk Saree",
      category: "sarees",
      price: 1299,
      originalPrice: 1599,
      fabric: "Pure Silk",
      image: elegantSilkSaree,
      badge: "Bestseller",
    },
    {
      id: "AV-002",
      name: "Cotton Kurti Set",
      category: "kurtis",
      price: 799,
      originalPrice: 999,
      fabric: "Cotton",
      image: cottonKurtiSet,
      badge: "New Arrival",
    },
    {
      id: "AV-003",
      name: "Comfortable Nightie",
      category: "nighties",
      price: 459,
      originalPrice: null,
      fabric: "Cotton Blend",
      image: comfortableNightie,
      badge: null,
    },
    {
      id: "AV-004",
      name: "Daily Wear Kurti",
      category: "daily-wear",
      price: 649,
      originalPrice: 799,
      fabric: "Cotton",
      image: dailyWearKurti,
      badge: "Popular",
    },
    {
      id: "AV-005",
      name: "Designer Saree",
      category: "sarees",
      price: 1899,
      originalPrice: 2299,
      fabric: "Georgette",
      image: designerSaree,
      badge: "Premium",
    },
    {
      id: "AV-006",
      name: "Embroidered Kurti",
      category: "kurtis",
      price: 999,
      originalPrice: 1199,
      fabric: "Cotton Silk",
      image: embroideredKurti,
      badge: "Limited",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleWhatsAppOrder = (product: any) => {
    const message = `Hi! I'm interested in ${product.name} (${product.id}) priced at ₹${product.price}. Please share more details.`;
    window.open(
      `https://wa.me/918972867139?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="font-display text-4xl font-bold text-primary mb-4">
            Our Collection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our beautiful range of authentic ethnic wear, carefully
            curated for modern women
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-2"
              >
                {category.name}
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              className="group product-card border-border hover:border-primary/20 overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {product.badge && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                      {product.badge}
                    </Badge>
                  )}

                  {/* Quick Actions Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      onClick={() => handleWhatsAppOrder(product)}
                      className="whatsapp-green hover:whatsapp-green/90"
                      size="sm"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Order Now
                    </Button>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">
                      {product.id}
                    </p>
                    <h3 className="font-semibold text-primary group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {product.fabric}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg text-primary">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                    {product.originalPrice && (
                      <Badge variant="destructive" className="text-xs">
                        {Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100
                        )}
                        % OFF
                      </Badge>
                    )}
                  </div>

                  <Button
                    onClick={() => handleWhatsAppOrder(product)}
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    size="sm"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Order via WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-center mt-12 text-muted-foreground">
          Showing {filteredProducts.length} of {products.length} products
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="inline-block bg-muted/50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="font-display text-2xl font-semibold text-primary mb-3">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-muted-foreground mb-6">
              Contact us directly and we'll help you find the perfect outfit for
              your needs
            </p>
            <Button
              onClick={() =>
                window.open(
                  "https://wa.me/918972867139?text=Hi! I'm looking for specific ethnic wear. Can you help me?",
                  "_blank"
                )
              }
              className="whatsapp-green hover:whatsapp-green/90"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Chat with Us
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Shop;
