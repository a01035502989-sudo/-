import React from 'react';
import GlassCard from '../components/ui/GlassCard';
import Header from '../components/navigation/Header';
import { ABOUT_IMG } from '../images/assets';

const ProfilePage: React.FC = () => {
  const skills = ['Figma', 'ProtoPie', 'Adobe Suite', 'HTML/CSS', 'React Basic'];
  const keywords = ['#미니멀리즘', '#사용자경험', '#데이터기반'];

  return (
    <GlassCard>
      <Header title="About Me" />
      
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-0 space-y-8">
        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden h-48 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent opacity-60 z-10" />
            <img src={ABOUT_IMG} alt="Workspace" className="w-full h-full object-cover" />
        </div>

        {/* Introduction */}
        <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">
                단순히 예쁜 그림이 아닌,<br/>
                <span className="text-purple-400">숫자로 증명되는 디자인</span>을 합니다.
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
                5년 차 프리랜서로서 스타트업부터 대기업 프로젝트까지 다양한 클라이언트와 협업하며 브랜드의 언어를 시각화했습니다.
                <br /><br />
                사용자의 문제를 해결하는 것이 디자인의 본질이라 믿습니다. 심미적인 아름다움을 넘어, 기능적이고 직관적인 경험을 설계합니다.
            </p>
        </div>

        {/* Skills */}
        <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Skillset</h4>
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-medium text-slate-200 border border-white/5">
                        {skill}
                    </span>
                ))}
            </div>
        </div>

        {/* Keywords */}
        <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Keywords</h4>
            <div className="flex flex-wrap gap-3 text-sm text-cyan-400">
                {keywords.map(k => <span key={k}>{k}</span>)}
            </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ProfilePage;