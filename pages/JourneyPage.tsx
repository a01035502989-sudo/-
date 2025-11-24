import React from 'react';
import GlassCard from '../components/ui/GlassCard';
import Header from '../components/navigation/Header';

const JourneyPage: React.FC = () => {
  const experiences = [
    {
      year: '2024 - Current',
      role: 'Founder & Lead Designer',
      company: 'Freelance Design Studio',
      description: '브랜드 아이덴티티 구축부터 UI/UX 디자인까지 통합 디자인 솔루션을 제공하는 1인 스튜디오 운영.',
      highlight: true
    },
    {
      year: '2022 - 2023',
      role: 'Product Designer',
      company: 'OO Tech Startup',
      description: '시리즈 B 단계 스타트업의 리드 디자이너. 앱 개편을 주도하여 MAU 200% 성장에 기여.',
      highlight: false
    },
    {
      year: '2020 - 2021',
      role: 'UI/UX Designer',
      company: 'XX Creative Agency',
      description: '삼성, SK 등 대기업 클라이언트 프로젝트 수행. 디자인 시스템 구축 및 운영 경험.',
      highlight: false
    }
  ];

  return (
    <GlassCard>
      <Header title="My Journey" />
      
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-2">
        <div className="relative border-l border-white/10 ml-3 space-y-10 pb-10">
          
          {experiences.map((item, index) => (
            <div key={index} className="relative pl-8 group">
              {/* Timeline Dot */}
              <div className={`
                absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full border border-slate-900
                ${item.highlight ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'bg-slate-600'}
                transition-colors duration-300
              `} />
              
              {/* Content */}
              <div className="flex flex-col space-y-2">
                <span className={`text-xs font-semibold tracking-wide ${item.highlight ? 'text-cyan-400' : 'text-slate-500'}`}>
                  {item.year}
                </span>
                <h3 className="text-lg font-bold text-white leading-tight">
                  {item.role}
                </h3>
                <span className="text-sm text-purple-400 font-medium">@{item.company}</span>
                <p className="text-sm text-slate-400 leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

          {/* Education / Early Career Indicator */}
          <div className="relative pl-8 opacity-50">
             <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-700 border border-slate-900" />
             <p className="text-xs text-slate-500">Earlier History...</p>
          </div>

        </div>
      </div>
    </GlassCard>
  );
};

export default JourneyPage;