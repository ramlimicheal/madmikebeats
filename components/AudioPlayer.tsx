import React, { ChangeEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePlayer } from '../contexts/PlayerContext';
import { Link } from 'react-router-dom';

const PlayIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" /></svg>;
const PauseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M6.75 5.25a.75.75 0 00-.75.75v12c0 .414.336.75.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3zm7.5 0a.75.75 0 00-.75.75v12c0 .414.336.75.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3z" clipRule="evenodd" /></svg>;
const NextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M5.59 7.41 10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z" transform="rotate(180 12 12)" /></svg>;
const PrevIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M5.59 7.41 10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z" /></svg>;

const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const AudioPlayer: React.FC = () => {
    const { currentBeat, isPlaying, duration, currentTime, togglePlayPause, seek, nextTrack, prevTrack } = usePlayer();

    useEffect(() => {
        if (currentBeat) {
            document.body.style.paddingBottom = '5.5rem'; 
        }
        return () => {
            document.body.style.paddingBottom = '0';
        };
    }, [currentBeat]);
    
    if (!currentBeat) {
        return null;
    }

    const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
        seek(Number(e.target.value));
    };

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="fixed bottom-0 left-0 right-0 z-50"
            >
                <style jsx="true">{`
                    input[type="range"]::-webkit-slider-thumb {
                         -webkit-appearance: none;
                         appearance: none;
                         width: 14px;
                         height: 14px;
                         background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
                         border-radius: 9999px;
                         cursor: pointer;
                         margin-top: -5px;
                         box-shadow: 0 2px 8px rgba(251, 191, 36, 0.3);
                    }
                     input[type="range"]::-moz-range-thumb {
                         width: 14px;
                         height: 14px;
                         background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
                         border-radius: 9999px;
                         cursor: pointer;
                         box-shadow: 0 2px 8px rgba(251, 191, 36, 0.3);
                    }
                    input[type="range"]::-webkit-slider-runnable-track {
                        background: linear-gradient(to right, #f59e0b 0%, #f59e0b var(--progress), #3f3f46 var(--progress), #3f3f46 100%);
                    }
                `}</style>
                <div className="bg-zinc-900/95 backdrop-blur-xl border-t border-zinc-800/50 p-4 shadow-2xl">
                <div className="max-w-7xl mx-auto flex items-center gap-4">
                    <Link to={`/beats/${currentBeat.id}`}>
                        <img src={currentBeat.artworkUrl} alt={currentBeat.title} className="w-14 h-14 rounded-md object-cover" />
                    </Link>
                    <div className="flex-shrink-0 w-32 md:w-48">
                        <p className="text-zinc-100 font-semibold truncate">{currentBeat.title}</p>
                        <p className="text-zinc-400 text-sm">{currentBeat.artist}</p>
                    </div>

                    <div className="flex items-center justify-center gap-4 flex-shrink-0">
                        <button onClick={prevTrack} className="text-zinc-400 hover:text-amber-400 transition-colors duration-200"><PrevIcon /></button>
                        <button onClick={togglePlayPause} className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-black hover:from-amber-300 hover:to-amber-500 transition-all duration-200 shadow-lg shadow-amber-500/30">
                            {isPlaying ? <PauseIcon /> : <PlayIcon />}
                        </button>
                        <button onClick={nextTrack} className="text-zinc-400 hover:text-amber-400 transition-colors duration-200"><NextIcon /></button>
                    </div>

                    <div className="flex-grow flex items-center gap-3">
                        <span className="text-xs text-zinc-400 w-10 text-right font-medium">{formatTime(currentTime)}</span>
                        <input
                            type="range"
                            min="0"
                            max={duration || 0}
                            value={currentTime}
                            onChange={handleSeek}
                            className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer range-sm hover:h-1.5 transition-all duration-200"
                        />
                        <span className="text-xs text-zinc-400 w-10 font-medium">{formatTime(duration)}</span>
                    </div>
                </div>
            </div>
        </motion.div>
        </AnimatePresence>
    );
};

export default AudioPlayer;