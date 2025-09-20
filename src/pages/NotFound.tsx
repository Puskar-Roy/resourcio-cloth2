import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background pattern-floral">
      <div className="text-center space-y-6 animate-fade-in">
        <div className="space-y-4">
          <h1 className="font-display text-6xl md:text-8xl font-bold text-primary">404</h1>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-primary">
            Page Not Found
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist. Let's get you back to our beautiful collection.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <Link to="/">
            <Button size="lg" className="btn-gradient">
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Button>
          </Link>
          <Link to="/shop">
            <Button size="lg" variant="outline">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Browse Collection
            </Button>
          </Link>
        </div>
        
        <div className="pt-8">
          <p className="font-script text-xl text-accent">
            "Grace Woven in Every Thread"
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
