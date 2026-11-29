import React from 'react';
import { X } from 'lucide-react';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#1e1a18] border border-stone-700 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-stone-800">
          <h2
            id="rules-modal-title"
            className="font-display text-xl font-bold text-amber-300"
          >
            Cómo jugar en La Frutera
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar instrucciones"
            className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ol className="space-y-3 text-sm text-stone-300 leading-relaxed">
          <li>
            <strong className="text-stone-100">1. Elige tus frutas:</strong>{' '}
            Presiona los botones de frutas abajo del tablero (o las teclas{' '}
            <span className="font-led text-amber-300">1</span> al{' '}
            <span className="font-led text-amber-300">8</span>) para apostar 1
            crédito por toque. Haz clic derecho en un botón para restar 1.
          </li>
          <li>
            <strong className="text-stone-100">2. Presiona Jugar:</strong> La
            luz recorrerá las 24 casillas del tablero hasta detenerse en una
            fruta, un símbolo especial o la casilla de{' '}
            <span className="text-emerald-300 font-semibold">Suerte</span>.
          </li>
          <li>
            <strong className="text-stone-100">
              3. Trenecito de la Suerte:
            </strong>{' '}
            Si caes en{' '}
            <span className="text-emerald-300 font-semibold">Suerte</span>, la
            maquinita encenderá de 2 a 4 casillas adicionales al azar para darte
            premios múltiples.
          </li>
          <li>
            <strong className="text-stone-100">4. Doble o Nada:</strong> Cuando
            ganes un premio, puedes presionar{' '}
            <span className="text-emerald-400 font-semibold">Cobrar</span> para
            pasarlo directo a tu crédito, o arriesgarlo con{' '}
            <span className="text-sky-300 font-semibold">Menor (1–6)</span> o{' '}
            <span className="text-amber-300 font-semibold">Mayor (8–13)</span>{' '}
            para duplicar tu premio. Si sale <span className="font-led">07</span>,
            gana la casa.
          </li>
        </ol>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
