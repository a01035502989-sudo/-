import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Header from '../components/navigation/Header';
import { GALLERY_ITEMS } from '../images/assets';

interface GalleryItem {
  id: number;
  url: string;
  title: string;
  category: string;
}

const GalleryPage: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <GlassCard>
      <Header title="Visual Log" />
      
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 pt-0">
        <div className="grid grid-cols-2 gap-3 pb-6">
          {GALLERY_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              layoutId={`image-${item.id}`}
              onClick={() => setSelectedItem(item)}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group bg-slate-800"
            >
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center">
                <span className="text-white text-xs font-bold">{item.title}</span>
                <span className="text-slate-300 text-[10px]">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm rounded-[2rem]"
            onClick={() => setSelectedItem(null)}
          >
            <button 
              className="absolute top-4 right-4 p-2 text-white bg-white/10 rounded-full hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedItem(null);
              }}
            >
              <X size={20} />
            </button>
            <motion.div 
              layoutId={`image-${selectedItem.id}`}
              className="w-full max-w-sm rounded-2xl overflow-hidden bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedItem.url} alt={selectedItem.title} className="w-full h-auto max-h-[60vh] object-cover" />
              <div className="p-4 bg-slate-900 border-t border-white/10">
                <h3 className="text-white font-bold">{selectedItem.title}</h3>
                <p className="text-sm text-purple-400">{selectedItem.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
};

export default GalleryPage;