
import React, { useState, useEffect } from 'react';
import { MOCK_BOOTHS } from '../constants';
import { PollingBooth } from '../types';

interface BoothFinderProps {
  onBack: () => void;
}

const BoothFinder: React.FC<BoothFinderProps> = ({ onBack }) => {
  const [userLocation, setUserLocation] = useState<{lat: number, lon: number} | null>(null);
  const [sortedBooths, setSortedBooths] = useState<PollingBooth[]>(MOCK_BOOTHS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          setUserLocation(loc);
          
          // Simple distance sorting simulation
          const withDistance = MOCK_BOOTHS.map(b => ({
            ...b,
            distance: Math.sqrt(Math.pow(b.latitude - loc.lat, 2) + Math.pow(b.longitude - loc.lon, 2)) * 111 // rough km
          })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
          
          setSortedBooths(withDistance);
          setLoading(false);
        },
        () => {
          setLoading(false);
        }
      );
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 md:py-10">
      {/* High-Contrast Sticky Header */}
      <div className="sticky top-0 z-20 -mx-4 px-6 py-6 bg-white/80 backdrop-blur-xl border-b border-slate-200 mb-10 flex items-center gap-6 shadow-sm">
        <button 
          onClick={onBack} 
          className="w-12 h-12 flex items-center justify-center rounded-[1rem] bg-white shadow-xl border border-slate-200 text-slate-600 hover:text-[#008751] hover:border-green-200 transition-all active:scale-95"
          aria-label="Back"
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter leading-none">Find Your Booth</h2>
          <p className="text-[10px] font-black text-[#008751] uppercase tracking-[0.3em] mt-2">NaijaVote • Polling Locator</p>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#008751] rounded-[2rem] p-8 mb-10 shadow-2xl shadow-green-900/20 flex items-start gap-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="bg-white/20 text-white p-4 rounded-2xl backdrop-blur-md shadow-inner">
          <i className="fas fa-map-location-dot text-2xl"></i>
        </div>
        <div className="relative z-10">
          <h3 className="font-black text-white text-xl tracking-tight">Prefer In-Person?</h3>
          <p className="text-green-50 text-sm mt-2 font-medium leading-relaxed">
            If digital accreditation fails or you prefer the traditional booth experience, use the list below to find your registered unit. 
            Bring your physical PVC.
          </p>
        </div>
      </div>

      {/* Booth List */}
      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-24 bg-white/60 backdrop-blur-md rounded-[2.5rem] border-2 border-dashed border-slate-200 shadow-inner">
            <div className="relative inline-block">
              <div className="animate-spin rounded-full h-20 w-20 border-[6px] border-slate-100 border-t-[#008751] mx-auto shadow-sm"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fas fa-satellite-dish text-slate-300 text-xl"></i>
              </div>
            </div>
            <p className="mt-8 text-slate-500 font-black uppercase tracking-widest text-xs">Pinging local units...</p>
          </div>
        ) : (
          <div className="space-y-6 pb-24">
            {sortedBooths.map(booth => (
              <div 
                key={booth.id} 
                className="bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-white hover:border-green-200 hover:shadow-2xl hover:shadow-green-900/10 transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-green-50 group-hover:text-[#008751] transition-all shrink-0 shadow-inner border border-slate-100">
                      <i className="fas fa-building-flag text-2xl"></i>
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 text-xl tracking-tighter">{booth.name}</h4>
                      <p className="text-slate-400 text-sm mt-1 font-medium">{booth.address}</p>
                      {booth.distance && (
                        <div className="flex items-center gap-2 mt-4 bg-green-50 w-fit px-3 py-1.5 rounded-full border border-green-100">
                          <span className="inline-block w-2 h-2 rounded-full bg-[#008751] animate-pulse"></span>
                          <span className="text-[10px] font-black text-[#008751] uppercase tracking-widest">
                            {booth.distance.toFixed(1)} KM Radius
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${booth.latitude},${booth.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-900 text-white px-8 py-4 rounded-2xl text-sm font-black flex items-center justify-center gap-3 hover:bg-[#008751] transition-all active:scale-95 shadow-2xl"
                  >
                    <i className="fas fa-location-arrow"></i>
                    Navigate
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BoothFinder;
