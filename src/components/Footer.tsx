import { Utensils } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40 mt-16">
      <div className="container px-4 md:px-8 py-12 flex flex-col md:flex-row gap-8 justify-between">
        <div className="flex flex-col gap-4 max-w-sm">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-full text-primary-foreground">
              <Utensils size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">CraveBite</span>
          </Link>
          <p className="text-muted-foreground text-sm">
            Delivering the best, freshest, and most mouth-watering fast food directly to your table. Taste the difference today!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link to="/menu" className="text-sm text-muted-foreground hover:text-primary transition-colors">Menu</Link>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
          </div>
          
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-foreground">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Instagram
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CraveBite. All rights reserved.</p>
      </div>
    </footer>
  );
}
