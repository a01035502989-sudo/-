import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Header from '../components/navigation/Header';

const ContactPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <GlassCard>
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-2">
            <CheckCircle className="w-8 h-8 text-emerald-500" />
          </div>
          <h3 className="text-xl font-bold text-white">전송 완료!</h3>
          <p className="text-slate-300 text-sm">
            문의해주셔서 감사합니다.<br/>
            빠른 시일 내에 이메일로 회신 드리겠습니다.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="mt-6 px-6 py-2 rounded-full bg-white/10 text-sm text-white hover:bg-white/20 transition-colors"
          >
            추가 문의하기
          </button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <Header title="Let's Work Together" />
      
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-0">
        <div className="mb-6">
          <p className="text-slate-300 text-sm">
            당신의 브랜드에 날개를 달아드릴 준비가 되었습니다.<br/>
            <span className="text-cyan-400 font-medium">3분 안에 답장을 드립니다.</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pb-6">
          <div className="space-y-1">
            <label className="text-xs text-slate-400 ml-1">이름 / 회사명 <span className="text-red-400">*</span></label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
              placeholder="홍길동 / XX컴퍼니"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 ml-1">이메일 주소 <span className="text-red-400">*</span></label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
              placeholder="example@email.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 ml-1">예산 범위 (선택)</label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm appearance-none"
            >
                <option value="" className="bg-slate-800 text-slate-400">선택해주세요</option>
                <option value="small" className="bg-slate-800">~ 500만원</option>
                <option value="medium" className="bg-slate-800">500만원 ~ 2,000만원</option>
                <option value="large" className="bg-slate-800">2,000만원 이상</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 ml-1">의뢰 내용 <span className="text-red-400">*</span></label>
            <textarea
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm resize-none"
              placeholder="프로젝트에 대해 간단히 설명해주세요."
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Send size={18} />
            <span>전송하기</span>
          </button>
        </form>
      </div>
    </GlassCard>
  );
};

export default ContactPage;