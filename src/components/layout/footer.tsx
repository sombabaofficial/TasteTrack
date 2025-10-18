import Link from "next/link";
import { Utensils } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Utensils className="h-6 w-6 text-primary mr-2" />
            <span className="font-bold text-lg font-headline text-foreground">TasteTrack</span>
          </div>
          <div className="text-sm text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} TasteTrack. All Rights Reserved.</p>
            <p>Your next favorite meal, delivered with love.</p>
          </div>
          <nav className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition-colors">About Us</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
