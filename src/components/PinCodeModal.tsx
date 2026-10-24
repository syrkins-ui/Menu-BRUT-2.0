import React, { useState, useEffect } from 'react';
import { X, Lock, Delete } from 'lucide-react';

interface PinCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const CORRECT_PINS = ['1234', '2024', '0000', '1111'];

export default function PinCodeModal({ isOpen, onClose, onSuccess }: PinCodeModalProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleKeyPress = (digit: string) => {
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      setError(false);

      if (nextPin.length === 4) {
        if (CORRECT_PINS.includes(nextPin)) {
          setTimeout(() => {
            setPin('');
            onSuccess();
          }, 200);
        } else {
          setTimeout(() => {
            setError(true);
            setPin('');
          }, 300);
        }
      }
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleKeyPress(e.key);
      } else if (e.key === 'Backspace') {
        handleDelete();
      } else if (e.key === 'Escape') {
        setPin('');
        setError(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, pin]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" id="pin-modal-overlay">
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 w-full max-w-xs shadow-2xl text-white flex flex-col items-center relative">
        <button
          onClick={() => {
            setPin('');
            setError(false);
            onClose();
          }}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 rounded-full cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-amber-400 mb-3 mt-2">
          <Lock className="w-5 h-5" />
        </div>

        <h3 className="font-serif text-lg font-bold text-neutral-100">
          Acceso Personal
        </h3>
        <p className="font-sans text-xs text-neutral-400 text-center mt-1 mb-6">
          Ingresá el PIN de 4 dígitos para editar el menú
        </p>

        {/* PIN Dots indicator */}
        <div className={`flex space-x-4 mb-8 ${error ? 'animate-shake' : ''}`}>
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${
                idx < pin.length
                  ? 'bg-amber-400 border-amber-300 scale-110 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                  : 'bg-neutral-800 border-neutral-700'
              } ${error ? 'bg-red-500 border-red-400' : ''}`}
            />
          ))}
        </div>

        {error && (
          <p className="text-red-400 text-xs font-sans mb-3 -mt-4 animate-fade-in">
            PIN incorrecto. Probá con 1234.
          </p>
        )}

        {/* Virtual Keypad */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-[220px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
            <button
              key={d}
              onClick={() => handleKeyPress(d)}
              className="h-14 rounded-2xl bg-neutral-800/80 hover:bg-neutral-700 active:scale-95 text-lg font-serif font-bold text-white transition-all cursor-pointer border border-neutral-700/50 flex items-center justify-center"
            >
              {d}
            </button>
          ))}
          <div />
          <button
            onClick={() => handleKeyPress('0')}
            className="h-14 rounded-2xl bg-neutral-800/80 hover:bg-neutral-700 active:scale-95 text-lg font-serif font-bold text-white transition-all cursor-pointer border border-neutral-700/50 flex items-center justify-center"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            className="h-14 rounded-2xl bg-neutral-800/50 hover:bg-neutral-700 active:scale-95 text-neutral-400 hover:text-white transition-all cursor-pointer border border-neutral-700/30 flex items-center justify-center"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
