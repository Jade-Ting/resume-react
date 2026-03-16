import React from 'react';

interface SketchyButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  theme?: 'yellow' | 'blue' | 'pink';
  icon?: React.ReactNode;
}

const SketchyButton: React.FC<SketchyButtonProps> = ({ 
  children, 
  onClick, 
  className = '',
  theme = 'yellow',
  icon
}) => {
  const getThemeClass = () => {
    switch(theme) {
      case 'yellow': return 'sketchy-box-yellow';
      case 'blue': return 'sketchy-box-blue';
      case 'pink': return 'sketchy-box-pink';
    }
  };

  return (
    <button 
      className={`sketchy-border sketchy-border-hover flex items-center justify-center gap-2 px-6 py-3 font-bold text-lg cursor-pointer ${getThemeClass()} ${className}`}
      onClick={onClick}
    >
      {icon}
      {children}
    </button>
  );
};

export default SketchyButton;