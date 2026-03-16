import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Send } from 'lucide-react';
import ParticleCanvas from '../components/ParticleCanvas';
import SketchyButton from '../components/SketchyButton';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-[calc(100vh-10rem)] flex items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none sketchy-border bg-white/50">
        <div className="absolute inset-0 pointer-events-auto">
          <ParticleCanvas />
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center max-w-2xl px-4 pointer-events-none">
        <div className="mb-8 relative inline-block">
          {/* Handdrawn decorative elements */}
          <div className="absolute -top-6 -left-10 text-4xl transform -rotate-12 pointer-events-none">✨</div>
          <div className="absolute top-10 -right-12 text-4xl transform rotate-12 pointer-events-none">💡</div>
          
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400" 
            alt="Alex Avatar" 
            className="w-48 h-48 object-cover sketchy-img mx-auto pointer-events-auto"
          />
        </div>

        <h1 className="text-5xl md:text-6xl font-black text-foreground mb-4 drop-shadow-sm">
          Hi, I'm <span className="bg-primary px-2 inline-block -rotate-2 rounded">Alex</span>!
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-bold text-foreground/80 mb-6">
          Creative Developer & Designer
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-10 pointer-events-auto">
          {['Front-end', 'UI/UX Design', 'Canvas Guru', 'Coffee Lover'].map((tag) => (
            <span key={tag} className="px-4 py-1 text-sm font-bold border-2 border-foreground 
              rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm 
              bg-white transform hover:rotate-3 transition-transform cursor-default">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto">
          <SketchyButton 
            theme="yellow" 
            icon={<ArrowRight />} 
            onClick={() => navigate('/resume')}
          >
            Explore Resume
          </SketchyButton>
          <SketchyButton 
            theme="blue" 
            icon={<Send />} 
            onClick={() => navigate('/contact')}
          >
            Contact Me
          </SketchyButton>
        </div>
      </div>
    </div>
  );
};

export default Home;