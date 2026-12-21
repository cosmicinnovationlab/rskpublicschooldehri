'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const ChatbotButton = ({ onClick }: { onClick?: () => void }) => (
  <div className="fixed bottom-24 right-4 z-[60]">
    <button
      type="button"
      onClick={onClick}
      className="group relative flex items-center gap-1.5 px-3 py-2 rounded-full shadow-xl transform hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      style={{ background: '#082f49', border: '1px solid #22d3ee' }}
      title="RSK Public School Bot"
      aria-label="Open RSK Public School Assistant"
    >
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
        style={{ background: '#22d3ee', color: '#082f49', fontFamily: 'var(--font-mono, monospace)' }}
      >
        RSK
      </div>
      <span className="hidden sm:inline text-[11px] font-bold" style={{ color: '#e0f2fe' }}>
        Ask RSK
      </span>
      <span
        className="w-4 h-4 font-black text-[9px] rounded-full flex items-center justify-center"
        style={{ background: '#0284c7', color: '#fff' }}
      >
        1
      </span>
    </button>
  </div>
);

const ChatbotWidget = dynamic(() => import('./ChatbotWidget'), {
  ssr: false,
  loading: () => <ChatbotButton />,
});
const AdmissionPopup = dynamic(() => import('./AdmissionPopup'), { ssr: false });

export default function HomeClientWidgets() {
  const [chatLoaded, setChatLoaded] = useState(false);
  const [popupLoaded, setPopupLoaded] = useState(false);

  useEffect(() => {
    const openPopup = () => setPopupLoaded(true);
    window.addEventListener('open-school-fit-quiz', openPopup);
    window.addEventListener('open-admission-popup', openPopup);
    return () => {
      window.removeEventListener('open-school-fit-quiz', openPopup);
      window.removeEventListener('open-admission-popup', openPopup);
    };
  }, []);

  return (
    <>
      {popupLoaded && <AdmissionPopup defaultOpen />}
      {chatLoaded ? (
        <ChatbotWidget defaultOpen />
      ) : (
        <ChatbotButton onClick={() => setChatLoaded(true)} />
      )}
    </>
  );
}
