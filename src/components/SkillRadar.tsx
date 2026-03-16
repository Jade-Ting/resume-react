import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const data = [
  { subject: 'Front-end', A: 90, fullMark: 100 },
  { subject: 'UI Design', A: 80, fullMark: 100 },
  { subject: 'UX', A: 75, fullMark: 100 },
  { subject: 'Backend', A: 60, fullMark: 100 },
  { subject: 'Animation', A: 85, fullMark: 100 },
  { subject: 'Tooling', A: 80, fullMark: 100 },
];

const SkillRadar: React.FC = () => {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          {/* Customizing PolarGrid for a sketchy feel: thick lines, dark color */}
          <PolarGrid stroke="#282828" strokeWidth={2} />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#282828', fontSize: 14, fontWeight: 'bold', fontFamily: 'Comic Sans MS, sans-serif' }}
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar 
            name="Skills" 
            dataKey="A" 
            stroke="#282828" 
            strokeWidth={3}
            fill="rgb(253, 216, 53)" 
            fillOpacity={0.7} 
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillRadar;