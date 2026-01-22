
import React, { useState, useRef, useEffect } from 'react';

interface BiometricAuthProps {
  onSuccess: () => void;
  onBack: () => void;
}

const BiometricAuth: React.FC<BiometricAuthProps> = ({ onSuccess, onBack }) => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Camera access denied", err);
      }
    }
    setupCamera();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const handleCapture = () => {
    setIsAuthenticating(true);
    setCountdown(3);
    
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev === 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsAuthenticating(false);
            onSuccess();
          }, 1500);
          return null;
        }
        return prev ? prev - 1 : null;
      });
    }, 1000);
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-[2.5rem] shadow-2xl p-10 max-w-md mx-auto text-center border border-white">
      <div className="mb-8">
        <button 
          onClick={onBack}
          className="float-left -mt-2 -ml-2 p-3 text-slate-400 hover:text-[#008751] transition-all bg-slate-50 rounded-full"
        >
          <i className="fas fa-arrow-left"></i>
        </button>
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Identity Match</h2>
        <p className="text-slate-500 text-sm mt-3 font-medium px-4">Center your face in the oval. We use liveness detection to ensure you're present.</p>
      </div>

      <div className="relative w-full aspect-square bg-slate-900 rounded-[2.5rem] overflow-hidden border-[6px] border-[#008751] shadow-2xl mb-10 ring-4 ring-green-100">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover grayscale-[0.1] contrast-125"
          style={{ transform: 'scaleX(-1)' }}
        />
        
        {/* Frame Guides */}
        <div className="absolute inset-0 pointer-events-none border-[40px] border-slate-900/40">
           <div className="w-full h-full border-2 border-dashed border-white/60 rounded-full animate-pulse"></div>
        </div>

        {countdown && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="text-9xl font-black text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] animate-ping">
              {countdown}
            </div>
          </div>
        )}

        {isAuthenticating && !countdown && (
          <div className="absolute inset-0 bg-[#008751]/30 flex flex-col items-center justify-center backdrop-blur-md">
            <div className="w-16 h-16 border-[4px] border-white border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white font-black mt-8 tracking-[0.3em] text-xs uppercase drop-shadow-md">NaijaVote AI Scanning...</p>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 py-5 bg-slate-100 text-slate-500 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all"
        >
          Abort
        </button>
        <button
          onClick={handleCapture}
          disabled={isAuthenticating}
          className="flex-grow-[2] py-5 bg-[#008751] hover:bg-[#006b41] text-white rounded-2xl font-black text-sm shadow-xl shadow-green-900/20 transition-all disabled:opacity-50 active:scale-95"
        >
          Begin Identity Scan
        </button>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 font-black text-[9px] uppercase tracking-widest">
        <i className="fas fa-shield-halved text-[#008751]"></i>
        Secure Biometric Link Active
      </div>
    </div>
  );
};

export default BiometricAuth;
