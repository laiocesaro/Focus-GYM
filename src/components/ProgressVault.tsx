import React, { useState } from 'react';
import { Camera, Image, Plus, HelpCircle, Dumbbell, Sparkles, AlertCircle, ArrowLeftRight, Trash2 } from 'lucide-react';
import { ProgressPhoto } from '../types';

interface ProgressVaultProps {
  photos: ProgressPhoto[];
  onAddPhoto: (photo: ProgressPhoto) => void;
  onDeletePhoto: (id: string) => void;
}

// Built-in cool demo progress pictures to show the slider working right away!
const DEMO_PHOTOS: ProgressPhoto[] = [
  {
    id: 'demo-1',
    date: '2026-03-01',
    imageUri: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    weightKg: 84.2,
    notes: 'Início do cutting. Foco 100% na dieta.',
    muscleGroups: ['Geral', 'Abdômen']
  },
  {
    id: 'demo-2',
    date: '2026-05-20',
    imageUri: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
    weightKg: 79.8,
    notes: 'Definição abdominal aumentando, cargas mantidas nos treinos.',
    muscleGroups: ['Peito', 'Abdômen', 'Geral']
  }
];

export default function ProgressVault({ photos, onAddPhoto, onDeletePhoto }: ProgressVaultProps) {
  const [photoList, setPhotoList] = useState<ProgressPhoto[]>(() => {
    // If photos is empty, combine with demos for awesome immediate experience
    return [...photos];
  });

  const combinedPhotos = [...DEMO_PHOTOS, ...photos];

  // Before / After comparison states
  const [beforePhotoId, setBeforePhotoId] = useState<string>('demo-1');
  const [afterPhotoId, setAfterPhotoId] = useState<string>(photos.length > 0 ? photos[photos.length - 1].id : 'demo-2');
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0-100

  // Upload/Add Form state
  const [imageSrc, setImageSrc] = useState<string>('');
  const [weightInput, setWeightInput] = useState<number | ''>('');
  const [notesInput, setNotesInput] = useState<string>('');
  const [dateInput, setDateInput] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedMuscle, setSelectedMuscle] = useState<string>('Geral');
  const [showAddForm, setShowAddForm] = useState(false);

  // Handle direct file uploads (Image to Base64)
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageSrc(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageSrc) return;

    const newPhoto: ProgressPhoto = {
      id: `photo-${Date.now()}`,
      date: dateInput || new Date().toISOString().split('T')[0],
      imageUri: imageSrc,
      weightKg: weightInput !== '' ? Number(weightInput) : undefined,
      notes: notesInput.trim() || undefined,
      muscleGroups: [selectedMuscle]
    };

    onAddPhoto(newPhoto);
    
    // Auto-set as the new "depois" (After) photo!
    setAfterPhotoId(newPhoto.id);

    // Reset Form
    setImageSrc('');
    setWeightInput('');
    setNotesInput('');
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    if (id.startsWith('demo-')) {
      alert('Imagens de demonstração não podem ser excluídas!');
      return;
    }
    onDeletePhoto(id);
    // fallback before/after to demos if deleted
    if (beforePhotoId === id) setBeforePhotoId('demo-1');
    if (afterPhotoId === id) setAfterPhotoId('demo-2');
  };

  const beforePhoto = combinedPhotos.find(p => p.id === beforePhotoId) || DEMO_PHOTOS[0];
  const afterPhoto = combinedPhotos.find(p => p.id === afterPhotoId) || DEMO_PHOTOS[1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="progress-vault-container">
      {/* Before and After Interactive Split Comparison Slider */}
      <div className="lg:col-span-6 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex flex-col justify-between" id="comparison-view-panel">
        <div>
          <span className="text-[10px] font-mono font-bold text-lime-400 uppercase tracking-widest bg-lime-400/10 border border-lime-400/20 px-2.5 py-1 rounded-full">
            INTELLIGENT SLIDER
          </span>
          <h2 className="text-xl font-black text-white uppercase italic tracking-tight mt-2.5 flex items-center gap-1.5">
            <ArrowLeftRight size={20} className="text-lime-400" /> Comparativo de Forma
          </h2>
          <p className="text-xs text-neutral-400 leading-normal mt-1 mb-5">
            Arraste a barra para focar na mudança muscular detalhada. Selecione as imagens de origem abaixo.
          </p>
        </div>

        {/* The Split Slider visual */}
        <div className="relative w-full aspect-[4/5] bg-black/40 border border-neutral-800 rounded-2xl overflow-hidden self-center select-none" id="split-slider-widget">
          {/* After image is the base background */}
          <img
            src={afterPhoto.imageUri}
            alt="Depois"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Label Depois */}
          <div className="absolute bottom-3 right-3 bg-neutral-900/90 backdrop-blur-md border border-neutral-750 px-3 py-1 rounded-xl text-[10px] font-bold font-mono text-lime-400 shadow-md uppercase z-20">
            Depois {afterPhoto.weightKg ? `(${afterPhoto.weightKg}kg)` : ''} - {afterPhoto.date.split('-').reverse().slice(0, 2).join('/')}
          </div>

          {/* Before image is inside a clipped container */}
          <div
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <img
              src={beforePhoto.imageUri}
              alt="Antes"
              referrerPolicy="no-referrer"
              className="absolute inset-y-0 left-0 w-full h-full object-cover max-w-none"
              style={{ width: '100%', height: '100%', minWidth: '100%' }} // Ensures alignment during slides
            />
            {/* Label Antes */}
            <div className="absolute bottom-3 left-3 bg-neutral-900/90 backdrop-blur-md border border-neutral-750 px-3 py-1 rounded-xl text-[10px] font-bold font-mono text-neutral-300 shadow-md uppercase z-20">
              Antes {beforePhoto.weightKg ? `(${beforePhoto.weightKg}kg)` : ''} - {beforePhoto.date.split('-').reverse().slice(0, 2).join('/')}
            </div>
          </div>

          {/* Real Slider handle bar */}
          <div
            className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-30"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -left-3.5 w-8 h-8 rounded-full bg-lime-400 border border-white text-black flex items-center justify-center shadow-md font-mono text-[10px] font-black">
              ↔
            </div>
          </div>

          {/* Invisible range control layered to allow sliding */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
          />
        </div>

        {/* Selectors for comparison */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div>
            <label className="text-[10px] uppercase text-neutral-400 font-bold block mb-1">Selecionar Antes</label>
            <select
              value={beforePhotoId}
              onChange={(e) => setBeforePhotoId(e.target.value)}
              className="w-full text-xs font-bold bg-neutral-850 border border-neutral-800 text-neutral-200 focus:border-lime-400 focus:outline-none p-2.5 rounded-xl cursor-pointer"
            >
              {combinedPhotos.map(p => (
                <option key={p.id} value={p.id} className="bg-neutral-900 text-xs">
                  {p.date.split('-').reverse().join('/')} {p.weightKg ? `(${p.weightKg}kg)` : ''} {p.id.startsWith('demo-') ? '[Demo]' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[10px] uppercase text-neutral-400 font-bold block mb-1">Selecionar Depois</label>
            <select
              value={afterPhotoId}
              onChange={(e) => setAfterPhotoId(e.target.value)}
              className="w-full text-xs font-bold bg-neutral-855 border border-neutral-800 text-neutral-200 focus:border-lime-400 focus:outline-none p-2.5 rounded-xl cursor-pointer"
            >
              {combinedPhotos.map(p => (
                <option key={p.id} value={p.id} className="bg-neutral-900 text-xs">
                  {p.date.split('-').reverse().join('/')} {p.weightKg ? `(${p.weightKg}kg)` : ''} {p.id.startsWith('demo-') ? '[Demo]' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Upload and gallery view */}
      <div className="lg:col-span-6 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex flex-col justify-between" id="gallery-panel">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-black text-white flex items-center gap-1.5 uppercase italic tracking-wider">
              <Image size={16} className="text-lime-400" /> Galeria de Evolução
            </h3>
            
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              id="toggle-add-photo-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-lime-400 hover:bg-lime-300 text-black rounded-xl text-xs font-black uppercase italic tracking-wide transition-all shadow-md cursor-pointer"
            >
              <Plus size={14} /> Adicionar Foto
            </button>
          </div>

          {/* Render New Photo Form option */}
          {showAddForm && (
            <form onSubmit={handleSubmitPhoto} className="bg-neutral-950 border border-neutral-850 p-4 rounded-2xl space-y-4 mb-5 animate-fade-in" id="add-photo-form">
              <div className="flex flex-col items-center justify-center border border-dashed border-neutral-700 rounded-2xl bg-neutral-900 p-4 min-h-[140px] text-center relative hover:bg-neutral-850 cursor-pointer">
                {imageSrc ? (
                  <div className="relative group w-full max-h-[160px] overflow-hidden rounded-xl">
                    <img src={imageSrc} alt="Preview" className="w-full h-full object-cover max-h-[160px]" />
                    <button
                      type="button"
                      onClick={() => setImageSrc('')}
                      className="absolute top-2 right-2 bg-black/80 hover:bg-black text-white p-1.5 rounded-full text-xs font-bold font-mono border border-white/10"
                    >
                      Remover
                    </button>
                  </div>
                ) : (
                  <>
                    <Camera size={28} className="text-lime-400 animate-pulse mb-1.5" />
                    <span className="text-xs font-bold text-neutral-200">Arraste ou clique para enviar foto</span>
                    <span className="text-[10px] text-neutral-500 mt-1">Carregue base64 da foto do treino</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handleImageFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      id="upload-photo-file"
                    />
                  </>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono">
                <div>
                  <label className="text-[10px] text-neutral-400 font-bold block mb-1">DATA</label>
                  <input
                    type="date"
                    required
                    value={dateInput}
                    onChange={(e) => setDateInput(e.target.value)}
                    className="w-full bg-neutral-850 border border-neutral-800 p-2 rounded-xl text-white text-xs focus:border-lime-400 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 font-bold block mb-1">PESO (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Ex: 81.2"
                    value={weightInput}
                    onChange={(e) => setWeightInput(e.target.value !== '' ? Number(e.target.value) : '')}
                    className="w-full bg-neutral-850 border border-neutral-800 p-2 rounded-xl text-white text-xs focus:border-lime-400 focus:outline-none transition-all text-center font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 font-mono">
                <div>
                  <label className="text-[10px] text-neutral-400 font-bold block mb-1">GRUPO EM FOCO</label>
                  <select
                    value={selectedMuscle}
                    onChange={(e) => setSelectedMuscle(e.target.value)}
                    className="w-full text-xs font-bold bg-neutral-850 border border-neutral-800 text-neutral-200 p-2 rounded-xl focus:border-lime-400 focus:outline-none"
                  >
                    {['Geral', 'Peito', 'Costas', 'Pernas', 'Braços', 'Ombros', 'Abdômen'].map(m => (
                      <option key={m} value={m} className="bg-neutral-900">{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-sans font-bold text-neutral-400 block mb-1 uppercase">Anotações da evolução</label>
                <input
                  type="text"
                  placeholder="Ex: Pump de bíceps insano pós-treino!"
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  className="w-full bg-neutral-850 border border-neutral-800 p-2 rounded-xl text-white text-xs focus:border-lime-400 focus:outline-none transition-all"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 px-3 py-2 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 text-neutral-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!imageSrc}
                  className="flex-1 px-3 py-2 bg-lime-400 hover:bg-lime-300 disabled:opacity-50 text-black rounded-xl text-xs font-black uppercase italic transition-all cursor-pointer shadow-md"
                >
                  Adicionar à Galeria
                </button>
              </div>
            </form>
          )}

          {/* Vault Gallery Loop */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[360px] overflow-y-auto pr-1 select-none" id="gallery-loop">
            {combinedPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group relative bg-neutral-950 border border-neutral-900 hover:border-lime-400/30 rounded-2xl overflow-hidden transition-all flex flex-col"
              >
                {/* Photo Frame */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={photo.imageUri}
                    alt="Evolução"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Hover Options Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2.5 flex flex-col justify-between">
                    <div className="flex justify-end gap-1">
                      {!photo.id.startsWith('demo-') && (
                        <button
                          onClick={() => handleDelete(photo.id)}
                          className="p-1.5 bg-red-600/90 hover:bg-red-500 text-white rounded-lg cursor-pointer transition-all border border-red-500/20"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                    
                    <button
                      onClick={() => {
                        // Quick pick to compare before / after
                        setAfterPhotoId(photo.id);
                      }}
                      className="cursor-pointer bg-lime-400 hover:bg-lime-300 text-black text-[10px] uppercase font-black py-1.5 px-2 rounded-xl text-center shadow"
                    >
                      Compare Depois ➜
                    </button>
                  </div>

                  {/* Absolute date badge */}
                  <span className="absolute top-2 left-2 bg-neutral-900/80 border border-neutral-750 rounded-lg px-2 py-0.5 text-[8px] font-mono tracking-wider font-bold text-neutral-300 uppercase">
                    {photo.date.split('-').reverse().slice(0, 2).join('/')}
                  </span>
                </div>

                {/* Micro info */}
                <div className="p-2.5 bg-neutral-900/60 flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-sans bg-lime-400/10 text-lime-400 px-1.5 py-0.5 rounded border border-lime-400/25 font-black uppercase tracking-wider">
                      {photo.muscleGroups?.[0] || 'Geral'}
                    </span>
                    {photo.weightKg && (
                      <span className="text-[10px] font-mono font-extrabold text-lime-400">
                        {photo.weightKg} kg
                      </span>
                    )}
                  </div>
                  {photo.notes && (
                    <p className="text-[9px] text-neutral-400 truncate mt-1 italic block" title={photo.notes}>
                      &ldquo;{photo.notes}&rdquo;
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-neutral-800 text-[10px] text-neutral-400 text-center uppercase font-sans tracking-wider font-bold flex items-center justify-center gap-1.5 bg-neutral-950 p-3 rounded-2xl border border-neutral-800/80">
          <Sparkles size={11} className="text-lime-400 animate-pulse" /> Registre e assista as mudanças no abdômen, dorsal e quadríceps!
        </div>
      </div>
    </div>
  );
}
