/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { StarField } from './components/StarField';
import { FingerprintStep } from './components/FingerprintStep';
import { CountdownStep } from './components/CountdownStep';
import { QuestionStep } from './components/QuestionStep';
import { ResponseStep } from './components/ResponseStep';
import { EarthStep } from './components/EarthStep';
import { StoryStep } from './components/StoryStep';

export default function App() {
  const [step, setStep] = useState<'FINGERPRINT' | 'COUNTDOWN' | 'QUESTION' | 'RESPONSE' | 'EARTH' | 'STORY' | 'FINAL_EARTH'>('FINGERPRINT');
  const [responseType, setResponseType] = useState<'YA' | 'TIDAK' | null>(null);

  const handleFingerprintComplete = () => setStep('COUNTDOWN');
  const handleCountdownComplete = () => setStep('QUESTION');
  
  const handleQuestionSelect = (ans: 'YA' | 'TIDAK') => {
    setResponseType(ans);
    setStep('RESPONSE');
  };

  const handleResponseComplete = () => setStep('EARTH');
  const handleBanyuwangiClick = () => setStep('STORY');
  const handleStoryComplete = () => setStep('FINAL_EARTH');

  return (
    <div className="relative w-full h-screen bg-[#00050f] font-sans overflow-hidden selection:bg-white/20 text-white">
      {/* Background Starfield */}
      <StarField />

      {/* Main Content Area */}
      <main className="absolute inset-0 flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {step === 'FINGERPRINT' && (
            // @ts-ignore
            <FingerprintStep key="fingerprint" onComplete={handleFingerprintComplete as any} />
          )}
          
          {step === 'COUNTDOWN' && (
            // @ts-ignore
            <CountdownStep key="countdown" onComplete={handleCountdownComplete as any} />
          )}

          {step === 'QUESTION' && (
            // @ts-ignore
            <QuestionStep key="question" onSelect={handleQuestionSelect as any} />
          )}

          {step === 'RESPONSE' && responseType && (
             // @ts-ignore
             <ResponseStep key="response" response={responseType} onComplete={handleResponseComplete as any} />
          )}

          {step === 'EARTH' && (
             // @ts-ignore
             <EarthStep key="earth" onBanyuwangiClick={handleBanyuwangiClick as any} />
          )}

          {step === 'STORY' && (
             <StoryStep key="story" onComplete={handleStoryComplete} />
          )}

          {step === 'FINAL_EARTH' && (
             <EarthStep key="final_earth" isFinal={true} />
          )}
        </AnimatePresence>
      </main>

      {/* Grain Overlay for aesthetic vibe */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
    </div>
  );
}
