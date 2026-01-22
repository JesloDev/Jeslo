
import React, { useState, useRef } from 'react';
import { verifyPVC } from '../services/geminiService';
import { VoterInfo } from '../types';

interface PVCVerificationProps {
  onVerified: (info: VoterInfo) => void;
  onGoToBooth: () => void;
  onBack: () => void;
}

const PVCVerification: React.FC<PVCVerificationProps> = ({ onVerified, onGoToBooth, onBack }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const data = await verifyPVC(base64);
        
        if (data && data.voterId) {
          onVerified({
            voterId: data.voterId,
            fullName: data.fullName,
            state: data.state,
            lga: "Lagos Mainland",
            pollingUnit: "001 - Secretariat",
            isDiaspora: false
          });
        } else {
          setError("Could not read PVC details clearly. Please ensure lighting is good and the card is flat.");
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError("AI verification failed. Please try a manual upload or visit a booth.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-[2.5rem] shadow-2xl p-10 max-w-md mx-auto border border-white">
      <div className="text-center mb-10">
        <button 
          onClick={onBack}
          className="float-left -mt-2 -ml-2 p-3 text-slate-400 hover:text-[#008751] transition-all bg-slate-50 rounded-full"
        >
          <i className="fas fa-arrow-left"></i>
        </button>
        <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-[#008751] shadow-inner">
          <i className="fas fa-id-card text-3xl"></i>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter">PVC Scan</h2>
        <p className="text-slate-500 text-sm mt-3 font-medium px-4">Identify yourself using your 12-digit Voter Identification Number (VIN).</p>
      </div>

      <div className="space-y-6">
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
          className="w-full py-10 px-8 border-2 border-dashed border-green-200 rounded-3xl flex flex-col items-center justify-center hover:bg-green-50/50 hover:border-[#008751] transition-all group relative overflow-hidden"
        >
          {isProcessing ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-[4px] border-slate-100 border-t-[#008751] mb-4"></div>
              <span className="text-sm font-black text-[#008751] uppercase tracking-widest">Validating with AI...</span>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <i className="fas fa-camera text-2xl text-[#008751]"></i>
              </div>
              <span className="font-black text-slate-800 text-lg">Upload PVC Image</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">JPEG or PNG • Max 5MB</span>
            </>
          )}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileUpload}
        />

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold flex items-center gap-3 animate-pulse">
            <i className="fas fa-exclamation-circle text-lg"></i>
            <span>{error}</span>
          </div>
        )}

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
          <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.3em]"><span className="bg-white/90 px-4 text-slate-300">Alternate Route</span></div>
        </div>

        <button
          onClick={onGoToBooth}
          className="w-full py-5 px-6 bg-slate-50 hover:bg-white text-slate-700 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 border border-slate-200 shadow-sm"
        >
          <i className="fas fa-map-location-dot text-[#008751]"></i>
          Find Physical Booth
        </button>
      </div>

      <div className="mt-10 pt-8 border-t border-slate-50 text-[10px] text-slate-400 text-center font-bold leading-relaxed uppercase tracking-widest">
        Encrypted biometric vault active. <br/>Data cleared after session close.
      </div>
    </div>
  );
};

export default PVCVerification;
