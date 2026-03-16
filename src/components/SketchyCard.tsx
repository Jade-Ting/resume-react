import React from 'react';

interface SketchyCardProps {
  children: React.ReactNode;
  className?: string;
  theme?: 'yellow' | 'blue' | 'pink' | 'white';
}

const SketchyCard: React.FC<SketchyCardProps> = ({ 
  children, 
  className = '',
  theme = 'white'
}) => {
  const getThemeClass = () => {
    switch(theme) {
      case 'yellow': return 'sketchy-box-yellow';
      case 'blue': return 'sketchy-box-blue';
      case 'pink': return 'sketchy-box-pink';
      default: return 'bg-white';
    }
  };

  return (
    <div className={`sketchy-border ${getThemeClass()} p-6 ${className}`}>
      {children}
    </div>
  );
};

export default SketchyCard;