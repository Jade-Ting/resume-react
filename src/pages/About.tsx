import React from 'react';
import { Heart, BookOpen, Coffee, Camera, Globe, MonitorPlay } from 'lucide-react';
import SketchyCard from '../components/SketchyCard';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-12 relative">
        <h1 className="text-5xl font-black mb-4 inline-block relative">
          Who am I?
          <span className="absolute -bottom-2 left-0 w-full h-3 bg-secondary/60 transform -rotate-1 -z-10"></span>
        </h1>
      </div>

      <div className="space-y-12">
        {/* Story */}
        <section>
          <SketchyCard theme="white" className="text-lg font-medium leading-relaxed space-y-4">
            <p>
              Hello! I'm a developer who believes coding is a form of art. I started my journey when I was experimenting with digital paintings and realized I could write rules to make them move playfully using code.
            </p>
            <p>
              I bridge the gap between design and engineering. While designers make things look beautiful, and engineers make things work perfectly, I strive to do both. I love quirky interfaces, subtle animations, and breaking the standard "grid" layouts when appropriate.
            </p>
          </SketchyCard>
        </section>

        {/* Interests */}
        <section>
          <h2 className="text-3xl font-black mb-6 flex items-center gap-2">
            <Heart /> What I Love
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, label: "Reading Sci-Fi", bg: "bg-primary" },
              { icon: Coffee, label: "Specialty Coffee", bg: "bg-secondary" },
              { icon: Camera, label: "Street Photo", bg: "bg-accent" },
              { icon: Globe, label: "Travel", bg: "bg-white" },
              { icon: MonitorPlay, label: "Indie Games", bg: "bg-primary" },
              { icon: Heart, label: "Cats", bg: "bg-accent" },
            ].map((item, i) => (
              <div key={i} className={`sketchy-border p-6 flex flex-col items-center justify-center gap-3 ${item.bg} sketchy-border-hover transform translate-y-0 hover:-rotate-3`}>
                <item.icon size={40} className="text-foreground" />
                <span className="font-bold text-lg">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section>
           <SketchyCard theme="blue" className="text-center p-10">
              <h2 className="text-3xl font-black mb-4">Core Value</h2>
              <p className="text-2xl font-bold bg-white inline-block px-4 py-2 border-2 border-foreground transform rotate-1">
                "Keep it simple, but make it memorable."
              </p>
           </SketchyCard>
        </section>
      </div>
    </div>
  );
};

export default About;