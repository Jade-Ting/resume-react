import React from 'react';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-8 mt-auto border-t-2 border-dashed border-foreground/30 relative">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="flex items-center space-x-2 text-foreground font-bold">
          <span>Crafted with</span>
          <Heart size={18} className="text-accent fill-accent" />
          <span>by Alex</span>
        </div>
        
        <div className="flex space-x-6">
          {[Github, Twitter, Linkedin].map((Icon, idx) => (
            <a 
              key={idx} 
              href="#" 
              className="p-2 sketchy-border sketchy-box-blue sketchy-border-hover hover:sketchy-box-yellow transition-colors"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
        
        <div className="text-sm font-medium text-foreground/70">
          © {new Date().getFullYear()} All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;