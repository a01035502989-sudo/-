import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between p-6 pb-2 shrink-0">
      <button
        onClick={() => navigate('/')}
        className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group"
        aria-label="Go back home"
      >
        <ArrowLeft className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
      </button>
      {title && (
        <h2 className="text-lg font-semibold text-white tracking-wide uppercase opacity-90">
          {title}
        </h2>
      )}
      <div className="w-9 h-9" /> {/* Spacer for centering */}
    </div>
  );
};

export default Header;