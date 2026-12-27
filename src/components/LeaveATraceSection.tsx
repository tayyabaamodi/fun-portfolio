import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useInView } from '../hooks/useInView';
import {
  ButterflyDoodle,
  FloralLaceCorner,
  HeartDoodle,
  SparkleDoodle,
} from './ScrapbookDoodles';

interface BrushColorOption {
  hex: string;
  label: string;
  bgClass: string;
}

const BRUSH_COLORS: BrushColorOption[] = [
  { hex: '#604734', label: 'Cocoa Brown', bgClass: 'bg-cocoa-surface' },
  { hex: '#f0c5d4', label: 'Blossom Pink', bgClass: 'bg-primary' },
  { hex: '#faf0a6', label: 'Butter Yellow', bgClass: 'bg-tertiary' },
  { hex: '#b0e2f5', label: 'Sky Blue', bgClass: 'bg-sky-accent' },
  { hex: '#f6d8d6', label: 'Blush Pink', bgClass: 'bg-secondary' },
  { hex: '#fffdef', label: 'Paper White', bgClass: 'bg-surface-container-low' },
];

const BRUSH_SIZES = [
  { size: 3, label: 'Small' },
  { size: 7, label: 'Medium' },
  { size: 14, label: 'Large' },
];

interface PinnedNote {
  id: string;
  text: string;
  tilt: number;
}

export function LeaveATraceSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const [brushColor, setBrushColor] = useState('#604734');
  const [brushSize, setBrushSize] = useState(7);
  const [isEraser, setIsEraser] = useState(false);

  const [notes, setNotes] = useState<PinnedNote[]>([]);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const { ref: sectionRef, isVisible } = useInView<HTMLElement>();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNoteModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const getCanvasPos = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pos = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    // Draw a single dot on click
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = isEraser ? '#fcf7d9' : brushColor;
    ctx.lineTo(pos.x + 0.01, pos.y + 0.01);
    ctx.stroke();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const pos = getCanvasPos(e);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = isEraser ? '#fcf7d9' : brushColor;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setNotes([]);
  };

  const handleSaveDoodle = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const exportCtx = exportCanvas.getContext('2d');
    if (!exportCtx) return;

    exportCtx.fillStyle = '#fcf7d9';
    exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    exportCtx.drawImage(canvas, 0, 0);

    const link = document.createElement('a');
    link.download = 'tayyaba-doodle.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  };

  const handlePinNote = () => {
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    const tilts = [-3, -2, 1, 2, -1];
    const tilt = tilts[notes.length % tilts.length];
    setNotes((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, text: trimmed, tilt },
    ]);
    setNoteInput('');
    setNoteModalOpen(false);
  };

  return (
    <section
      ref={sectionRef}
      id="scribble"
      className="relative overflow-hidden bg-surface py-20 px-6"
    >
      {/* Subtle Header Doodles (Canvas Area Kept Clear) */}
      <div
        className={`hidden md:block absolute top-12 left-[8%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
      >
        <ButterflyDoodle className="doodle-butterfly w-10 -rotate-12" />
      </div>
      <div
        className={`hidden sm:block absolute top-16 right-[10%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '120ms' }}
      >
        <SparkleDoodle className="doodle-twinkle w-7" />
      </div>
      <div
        className={`hidden lg:block absolute bottom-10 right-[6%] pointer-events-none ${
          isVisible ? 'doodle-pop-in' : 'opacity-0'
        }`}
        style={{ animationDelay: '180ms' }}
      >
        <HeartDoodle className="doodle-bounce w-7 rotate-12" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-wide">
            Leave a Trace
          </h2>
          <p className="font-handwriting text-handwriting-md text-on-surface mt-1">
            doodle right on the board with pastel colours, or pin a little sticky note for Tayyaba!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Toolbox */}
          <div className="paper-3d lg:col-span-4 bg-primary text-on-primary border-2 border-outline rounded-lg p-6 flex flex-col gap-5">
            {/* Colors */}
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider block mb-2">
                Brush Colors
              </span>
              <div className="flex flex-wrap gap-2.5">
                {BRUSH_COLORS.map((color) => {
                  const isActive = !isEraser && brushColor === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      aria-label={color.label}
                      aria-pressed={isActive}
                      onClick={() => {
                        setIsEraser(false);
                        setBrushColor(color.hex);
                      }}
                      className={`w-8 h-8 rounded-full border-2 border-outline ${
                        color.bgClass
                      } cursor-pointer transition-transform duration-150 hover:scale-105 ${
                        isActive ? 'ring-2 ring-outline ring-offset-2' : ''
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Brush Sizes */}
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider block mb-2">
                Brush Size
              </span>
              <div className="flex gap-2">
                {BRUSH_SIZES.map((item) => {
                  const isActive = brushSize === item.size;
                  return (
                    <button
                      key={item.size}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setBrushSize(item.size)}
                      className={`px-3 py-1.5 rounded-lg border-2 border-outline font-label text-label-sm cursor-pointer transition-colors duration-150 ${
                        isActive
                          ? 'bg-tertiary text-on-tertiary shadow-[2px_2px_0_#604734]'
                          : 'bg-surface-container-low text-on-surface hover:bg-secondary'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tools */}
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider block mb-2">
                Tools
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-pressed={!isEraser}
                  onClick={() => setIsEraser(false)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border-2 border-outline font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                    !isEraser
                      ? 'bg-cocoa-surface text-on-cocoa-surface shadow-[2px_2px_0_#604734]'
                      : 'bg-surface-container-low text-on-surface hover:bg-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    edit
                  </span>
                  <span>Pencil</span>
                </button>
                <button
                  type="button"
                  aria-pressed={isEraser}
                  onClick={() => setIsEraser(true)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border-2 border-outline font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                    isEraser
                      ? 'bg-cocoa-surface text-on-cocoa-surface shadow-[2px_2px_0_#604734]'
                      : 'bg-surface-container-low text-on-surface hover:bg-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    ink_eraser
                  </span>
                  <span>Eraser</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 pt-2 border-t-2 border-outline/20">
              <button
                type="button"
                onClick={() => setNoteModalOpen(true)}
                className="cartoon-press w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-tertiary text-on-tertiary border-2 border-outline shadow-[3px_3px_0_#604734] font-label text-label-lg hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  sticky_note_2
                </span>
                <span>Add Sticky Note</span>
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleClearCanvas}
                  className="cartoon-press flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-surface-container-low text-on-surface border-2 border-outline font-label text-label-lg hover:bg-secondary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    delete_sweep
                  </span>
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveDoodle}
                  className="cartoon-press flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-sky-accent text-on-sky-accent border-2 border-outline font-label text-label-lg hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>Save PNG</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Drawing Board */}
          <div className="paper-3d lg:col-span-8 relative bg-surface-container-low border-2 border-outline rounded-lg p-3">
            <FloralLaceCorner className="pointer-events-none absolute -top-2.5 -right-2.5 w-9 rotate-90 z-10 opacity-90" />
            <div className="relative border-2 border-dashed border-outline rounded-lg overflow-hidden bg-surface">
              <canvas
                ref={canvasRef}
                width={720}
                height={420}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="w-full h-80 sm:h-96 block cursor-crosshair touch-none"
              />
              <div className="absolute inset-0 pointer-events-none p-4 flex flex-wrap items-start gap-3">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    style={{ transform: `rotate(${note.tilt}deg)` }}
                    className="group pointer-events-auto relative w-36 p-3 bg-tertiary text-on-tertiary border-2 border-outline shadow-[3px_3px_0_#604734] font-handwriting text-handwriting-md leading-tight break-words"
                  >
                    <button
                      type="button"
                      aria-label="Remove sticky note"
                      onClick={() =>
                        setNotes((prev) => prev.filter((item) => item.id !== note.id))
                      }
                      className="opacity-0 group-hover:opacity-100 focus:opacity-100 absolute -top-2 -right-2 w-5 h-5 rounded-full bg-surface-container-low border border-outline flex items-center justify-center text-on-surface transition-opacity cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {note.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY NOTE MODAL */}
      {noteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Leave a sticky note"
          onClick={(e) => {
            if (e.target === e.currentTarget) setNoteModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-cocoa-surface/50 flex items-center justify-center p-4"
        >
          <div className="window-pop-in rounded-lg border-2 border-outline bg-surface-container-low text-on-surface shadow-[6px_6px_0_#604734] max-w-md w-full overflow-hidden">
            <div className="bg-primary text-on-primary px-6 py-4 border-b-2 border-outline flex items-center justify-between">
              <h3 className="font-title text-title-lg">Leave a sticky note!</h3>
              <button
                type="button"
                onClick={() => setNoteModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-surface-container-low border-2 border-outline flex items-center justify-center text-on-surface hover:bg-tertiary transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <textarea
                rows={3}
                maxLength={120}
                autoFocus
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Write a tiny message to pin on the board..."
                className="w-full rounded-lg border-2 border-outline bg-surface p-3 font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setNoteModalOpen(false)}
                  className="px-4 py-2 rounded-full bg-surface-container border-2 border-outline font-label text-label-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handlePinNote}
                  className="px-5 py-2 rounded-full bg-tertiary text-on-tertiary border-2 border-outline shadow-[3px_3px_0_#604734] font-label text-label-lg cursor-pointer"
                >
                  Stick it!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
