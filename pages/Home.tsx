import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Briefcase, Image as ImageIcon, Mail, Linkedin, Instagram, Dribbble } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { PROFILE_AVATAR } from '../images/assets';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const navItems = [
    { label: '내 소개 보러가기', path: '/profile', icon: User, color: 'hover:border-purple-500/50 hover:bg-purple-500/10' },
    { label: '성장 과정 확인하기', path: '/journey', icon: Briefcase, color: 'hover:border-blue-500/50 hover:bg-blue-500/10' },
    { label: '작업물 훔쳐보기', path: '/gallery', icon: ImageIcon, color: 'hover:border-cyan-500/50 hover:bg-cyan-500/10' },
    { label: '프로젝트 의뢰하기', path: '/contact', icon: Mail, color: 'hover:border-emerald-500/50 hover:bg-emerald-500/10' },
  ];

  return (
    <GlassCard className="p-0">
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6 overflow-y-auto">
        
        {/* Profile Image */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-400 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <img
            src={PROFILE_AVATAR}
            alt="Profile"
            className="relative w-32 h-32 rounded-full object-cover border-2 border-white/20 shadow-xl"
          />
        </div>

        {/* Name & Role */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            김이름 <span className="text-slate-400 text-base font-normal block mt-1">Brand Experience Designer</span>
          </h1>
          <p className="text-sm text-cyan-400 font-medium tracking-wide uppercase">
            Seoul, South Korea
          </p>
        </div>

        {/* CTA Slogan */}
        <p className="text-slate-300 text-sm leading-relaxed max-w-xs mx-auto italic border-l-2 border-purple-500 pl-4 text-left">
          "비즈니스의 본질을 꿰뚫는<br/>디자인 솔루션을 제안합니다."
        </p>

        {/* Navigation List */}
        <div className="w-full space-y-3 mt-4">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`
                w-full flex items-center justify-between p-4 rounded-xl
                bg-white/5 border border-white/5 backdrop-blur-sm
                text-slate-200 transition-all duration-300 group
                ${item.color}
              `}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                <span className="font-medium text-sm group-hover:translate-x-1 transition-transform">{item.label}</span>
              </div>
              <span className="text-slate-500 group-hover:text-white transition-colors">→</span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 pt-0 mt-auto">
        <div className="flex justify-center gap-6 mb-4">
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Dribbble size={20} /></a>
        </div>
        <p className="text-center text-xs text-slate-600">
          © 2024 Kim Name. All rights reserved.
        </p>
      </div>
    </GlassCard>
  );
};

export default Home;