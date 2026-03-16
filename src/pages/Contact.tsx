import React from 'react';
import { Send, Github, Linkedin, Twitter, Mail, MapPin } from 'lucide-react';
import SketchyCard from '../components/SketchyCard';
import SketchyButton from '../components/SketchyButton';

const Contact: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-4">Let's Connect!</h1>
        <p className="text-xl font-bold text-foreground/70">I'm always open to discussing new projects, creative ideas or opportunities.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        
        {/* Form Section */}
        <div className="lg:col-span-3">
          <SketchyCard theme="white">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-lg font-bold mb-2">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full p-4 text-lg font-medium sketchy-input"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold mb-2">Your Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full p-4 text-lg font-medium sketchy-input"
                />
              </div>
              
              <div>
                <label className="block text-lg font-bold mb-2">Message</label>
                <textarea 
                  rows={5}
                  placeholder="Drop a line here..."
                  className="w-full p-4 text-lg font-medium sketchy-input resize-none"
                ></textarea>
              </div>

              <SketchyButton theme="pink" icon={<Send size={20}/>} className="w-full mt-2">
                Send Message
              </SketchyButton>
            </form>
          </SketchyCard>
        </div>

        {/* Info & Socials Section */}
        <div className="lg:col-span-2 space-y-8">
          <SketchyCard theme="yellow" className="transform rotate-2">
            <h3 className="text-2xl font-black mb-6">Contact Info</h3>
            <ul className="space-y-4 font-bold text-lg">
              <li className="flex items-center gap-3">
                <Mail size={24} /> hi@alex.dev
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={24} /> Shanghai, CN
              </li>
            </ul>
          </SketchyCard>

          <SketchyCard theme="blue" className="transform -rotate-1">
             <h3 className="text-2xl font-black mb-6">Stalk me here</h3>
             <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'GitHub', icon: Github },
                  { name: 'LinkedIn', icon: Linkedin },
                  { name: 'Twitter', icon: Twitter },
                  { name: 'Email', icon: Mail }
                ].map((social, i) => (
                  <a key={i} href="#" className="flex flex-col items-center justify-center p-4 bg-white sketchy-border sketchy-border-hover gap-2">
                    <social.icon size={32} />
                    <span className="font-bold">{social.name}</span>
                  </a>
                ))}
             </div>
          </SketchyCard>
        </div>

      </div>
    </div>
  );
};

export default Contact;