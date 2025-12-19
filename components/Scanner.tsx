
import React, { useState, useRef } from 'react';
import { analyzeWaste } from '../geminiService';
import { WasteAnalysis, Language, Translation } from '../types';

interface ScannerProps {
  lang: Language;
  t: Translation;
}

const Scanner: React.FC<ScannerProps> = ({ lang, t }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WasteAnalysis | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setImage(base64);
        setLoading(true);
        setResult(null);
        try {
          const analysis = await analyzeWaste(base64, lang);
          setResult(analysis);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="scanner" className="py-20 bg-emerald-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">{t.scanTitle}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.scanDesc}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-emerald-100 overflow-hidden">
          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-4 border-dashed border-emerald-100 rounded-2xl h-80 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-300 hover:bg-emerald-50 transition-all group"
            >
              <i className="fas fa-camera text-6xl text-emerald-200 group-hover:text-emerald-400 mb-4"></i>
              <span className="text-xl font-medium text-emerald-800">{t.scanButton}</span>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*" 
              />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="relative">
                <img src={image} alt="Waste" className="rounded-2xl w-full h-80 object-cover shadow-md" />
                <button 
                  onClick={() => { setImage(null); setResult(null); }}
                  className="absolute top-4 right-4 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <div className="space-y-6">
                {loading ? (
                  <div className="h-full flex flex-col items-center justify-center py-12 space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                    <p className="text-emerald-800 font-medium">{t.aiAnalyzing}</p>
                  </div>
                ) : result && (
                  <div className="animate-fade-in">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-xl">
                        <i className="fas fa-sparkles"></i>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{t.aiResult}</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-emerald-50 rounded-xl">
                        <span className="block text-sm text-emerald-600 font-bold mb-1">{t.category}</span>
                        <span className="text-lg font-semibold text-emerald-900">{result.category}</span>
                      </div>
                      <div className="p-4 bg-emerald-50 rounded-xl">
                        <span className="block text-sm text-emerald-600 font-bold mb-1">{t.instructions}</span>
                        <span className="text-gray-700 leading-relaxed">{result.instructions}</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <div className="flex items-center gap-2">
                           <i className="fas fa-coins text-amber-500"></i>
                           <span className="font-bold text-amber-900">{lang === 'ar' ? 'نقاط مكتسبة' : 'Points Gagnés'}</span>
                        </div>
                        <span className="text-2xl font-black text-amber-600">+{result.points}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Scanner;
