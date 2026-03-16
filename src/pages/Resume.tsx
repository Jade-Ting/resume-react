import React from 'react';
import { User, Briefcase, Code, Terminal, Layers } from 'lucide-react';
import SketchyCard from '../components/SketchyCard';
import SkillRadar from '../components/SkillRadar';

const Resume: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      
      {/* Core Info */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <User className="text-foreground" size={32} />
          <h2 className="text-3xl font-black">Personal Info</h2>
        </div>
        <SketchyCard theme="yellow" className="flex flex-col md:flex-row gap-8 items-center">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200" 
            alt="Avatar" 
            className="w-32 h-32 object-cover sketchy-img"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12 w-full text-lg font-bold">
            <p>Name: Alex Doe</p>
            <p>Age: 26</p>
            <p>Phone: +86 123 4567 8900</p>
            <p>Email: hi@alex.dev</p>
            <p>Objective: Front-end Engineer</p>
            <p>Location: Shanghai, China</p>
          </div>
        </SketchyCard>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Skills Graph */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Terminal className="text-foreground" size={32} />
            <h2 className="text-3xl font-black">Skill Tree</h2>
          </div>
          <SketchyCard theme="white" className="h-[350px] flex items-center justify-center">
            <SkillRadar />
          </SketchyCard>
        </section>

        {/* Experience Timeline */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="text-foreground" size={32} />
            <h2 className="text-3xl font-black">Experience</h2>
          </div>
          <div className="relative pl-6 border-l-4 border-foreground border-dashed space-y-8">
            <div className="relative">
              <div className="absolute -left-[37px] top-2 w-6 h-6 bg-secondary sketchy-border rounded-full" />
              <SketchyCard theme="blue">
                <h3 className="text-xl font-bold mb-1">Senior Frontend Dev @ TechCorp</h3>
                <p className="text-sm font-bold text-foreground/60 mb-2">2022 - Present</p>
                <p>Architecting and building scalable React applications. Improved render performance by 40%.</p>
              </SketchyCard>
            </div>
            <div className="relative">
              <div className="absolute -left-[37px] top-2 w-6 h-6 bg-primary sketchy-border rounded-full" />
              <SketchyCard theme="white">
                <h3 className="text-xl font-bold mb-1">Web Designer @ CreativeStudio</h3>
                <p className="text-sm font-bold text-foreground/60 mb-2">2020 - 2022</p>
                <p>Created interactive UI prototypes and integrated Canvas animations for landing pages.</p>
              </SketchyCard>
            </div>
          </div>
        </section>
      </div>

      {/* Projects */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Code className="text-foreground" size={32} />
          <h2 className="text-3xl font-black">Projects</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Sketchify Notes', desc: 'A note-taking app with a unique hand-drawn UI.', tech: 'React, Tailwind', theme: 'pink' as const },
            { name: 'Particle Engine', desc: 'High performance 2D canvas particle library.', tech: 'TS, Canvas', theme: 'white' as const },
            { name: 'Echo Social', desc: 'Modern social media dashboard.', tech: 'Next.js, Node', theme: 'yellow' as const },
          ].map((project, i) => (
            <SketchyCard key={i} theme={project.theme} className="sketchy-border-hover group flex flex-col h-full">
              <div className="w-full h-32 bg-foreground/5 rounded-xl border-2 border-foreground mb-4 flex items-center justify-center text-4xl">
                 <Layers className="text-foreground/30" size={48} />
              </div>
              <h3 className="text-xl font-black mb-2">{project.name}</h3>
              <p className="flex-grow text-foreground/80 font-medium mb-4">{project.desc}</p>
              <div className="mt-auto flex justify-between items-center">
                <span className="text-sm font-bold bg-white px-2 py-1 border-2 border-foreground rounded rotate-2">{project.tech}</span>
                <a href="#" className="font-bold underline decoration-2 decoration-wavy underline-offset-4 hover:text-blue-600">View →</a>
              </div>
            </SketchyCard>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Resume;