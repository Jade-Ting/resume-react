import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Palette, User, FileText, Mail, Home as HomeIcon } from 'lucide-react';

const Navigation: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Resume', path: '/resume', icon: FileText },
    { name: 'About me', path: '/about', icon: User },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fdfcf5]/90 backdrop-blur-md border-b-4 border-foreground" style={{ borderRadius: '0 0 10px 20px/0 0 5px 15px' }}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="p-2 bg-primary rounded-full sketchy-border group-hover:scale-110 transition-transform">
            <Palette size={24} className="text-foreground" />
          </div>
          <span className="text-2xl font-bold tracking-wider">Alex.D</span>
        </Link>

        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-4 py-2 font-bold text-lg transition-all ${
                  isActive 
                    ? 'sketchy-border sketchy-box-yellow' 
                    : 'hover:text-primary hover:-translate-y-1'
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Nav Placeholder - simplified for prompt scope */}
        <div className="md:hidden flex space-x-4">
           {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className="p-2 text-foreground">
                <Icon size={24} />
              </Link>
            )
           })}
        </div>
      </div>
    </header>
  );
};

export default Navigation;