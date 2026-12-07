import React, { useState, useEffect } from "react";
import { Layout, Edit, Save, X, Upload, Image as ImageIcon, PlayCircle, ArrowLeft, ArrowRight, Star, Video } from "lucide-react";
import { defaultCarouselSlides, videoSlide, CarouselSlide } from "../../data/carouselData";

const GestionCarousel: React.FC = () => {
  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [editingSlide, setEditingSlide] = useState<CarouselSlide | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    try {
      const savedSlides = localStorage.getItem("carouselSlides");
      if (savedSlides) {
        const parsed = JSON.parse(savedSlides) as CarouselSlide[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasVideo = parsed.some((s) => s.type === "video");
          const merged = hasVideo ? parsed : [parsed[0], videoSlide, ...parsed.slice(1)];
          setSlides(merged);
          return;
        }
      }
    } catch {
      /* ignore */
    }
    setSlides(defaultCarouselSlides);
  }, []);

  const saveToStorage = (newSlides: CarouselSlide[]) => {
    setSlides(newSlides);
    localStorage.setItem("carouselSlides", JSON.stringify(newSlides));
  };

  const moveToFirst = (idx: number) => {
    if (idx <= 0) return;
    const updated = [...slides];
    const [picked] = updated.splice(idx, 1);
    updated.unshift(picked);
    saveToStorage(updated);
  };

  const moveSlide = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= slides.length) return;
    const updated = [...slides];
    [updated[idx], updated[target]] = [updated[target], updated[idx]];
    saveToStorage(updated);
  };

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 15 * 1024 * 1024) {
        alert("Le fichier est trop volumineux (max 15MB pour le carrousel local).");
        return;
      }
      const isVideo = file.type.startsWith("video/");
      const reader = new FileReader();
      reader.onloadend = () => {
        if (editingSlide) {
          setEditingSlide({
            ...editingSlide,
            url: reader.result as string,
            type: isVideo ? "video" : "image",
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;

    const updated = slides.map((s) => (s.id === editingSlide.id ? editingSlide : s));
    saveToStorage(updated);
    setShowForm(false);
    setEditingSlide(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Layout size={28} className="text-[#155DFC]" /> Gestion du Carrousel
        </h1>
        <p className="text-xs text-gray-500">
          Choisissez l'ordre d'affichage des visuels et de la vidéo du hero (le n°1 s'affiche en premier).
        </p>
      </div>

      <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`group border rounded-[1.5rem] overflow-hidden flex flex-col transition-all duration-300 shadow-sm ${
                  index === 0 ? "border-[#155DFC]/50 ring-2 ring-[#155DFC]/15" : "border-gray-100 hover:border-[#155DFC]/40"
                }`}
              >
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  {slide.type === "image" ? (
                    <img src={slide.url} alt={slide.title} className="w-full h-full object-cover transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full relative">
                      <video src={`${slide.url}#t=1`} preload="metadata" className="w-full h-full object-cover" muted playsInline />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <PlayCircle size={44} className="text-white drop-shadow-lg" />
                      </div>
                    </div>
                  )}

                  {/* Position + badge 1er */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <div className="w-7 h-7 bg-gray-950 text-white rounded-full flex items-center justify-center font-bold text-xs shadow-md">
                      {index + 1}
                    </div>
                    {index === 0 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[linear-gradient(135deg,#155DFC_0%,#00BBA7_100%)] text-white text-[10px] font-bold shadow-md">
                        <Star size={10} fill="currentColor" /> En 1er
                      </span>
                    )}
                    {slide.type === "video" && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-[10px] font-semibold">
                        <Video size={10} /> Vidéo
                      </span>
                    )}
                  </div>

                  {/* Statut */}
                  <div className="absolute top-3 right-3">
                    <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold shadow-md ${slide.isActive !== false ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
                      {slide.isActive !== false ? "Actif" : "Inactif"}
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col gap-2 bg-white">
                  <h3 className="font-bold text-gray-900 group-hover:text-[#155DFC] transition-colors text-sm leading-snug">
                    {slide.title}
                    {slide.accent && <span className="block text-xs font-medium text-gray-400">{slide.accent}</span>}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 italic">{slide.description}</p>

                  {/* Contrôles d'ordre */}
                  <div className="mt-auto pt-4 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveSlide(index, -1)}
                      disabled={index === 0}
                      title="Déplacer avant"
                      className="p-2 rounded-xl bg-[#F7FAFE] text-gray-600 hover:bg-[#155DFC]/10 hover:text-[#155DFC] disabled:opacity-30 disabled:cursor-not-allowed transition"
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSlide(index, 1)}
                      disabled={index === slides.length - 1}
                      title="Déplacer après"
                      className="p-2 rounded-xl bg-[#F7FAFE] text-gray-600 hover:bg-[#155DFC]/10 hover:text-[#155DFC] disabled:opacity-30 disabled:cursor-not-allowed transition"
                    >
                      <ArrowRight size={14} />
                    </button>
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => moveToFirst(index)}
                        className="flex-1 py-2 px-2.5 rounded-xl bg-[#155DFC]/10 text-[#155DFC] hover:bg-[#155DFC] hover:text-white transition text-[11px] font-bold flex items-center justify-center gap-1"
                      >
                        <Star size={12} /> Mettre en 1er
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setEditingSlide(slide);
                      setShowForm(true);
                    }}
                    className="mt-2 w-full py-2.5 bg-[#F7FAFE] text-gray-700 rounded-full hover:bg-gray-950 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest"
                  >
                    <Edit size={14} /> Modifier
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showForm && editingSlide && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl max-h-[92vh] overflow-y-auto p-8 sm:p-10 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Modifier le Slide</h2>
                <p className="text-gray-400 mt-1 font-medium italic text-sm">Personnalisez le visuel et les textes</p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="w-11 h-11 flex items-center justify-center bg-[#F7FAFE] hover:bg-red-50 hover:text-red-600 rounded-full transition-all text-gray-400"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Titre du slide</label>
                    <input
                      required
                      type="text"
                      value={editingSlide.title}
                      onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                      className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition-all duration-300 font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Sous-titre (2ᵉ ligne, optionnel)</label>
                    <input
                      type="text"
                      value={editingSlide.accent || ""}
                      onChange={(e) => setEditingSlide({ ...editingSlide, accent: e.target.value || undefined })}
                      placeholder="Ex: notre engagement."
                      className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition-all duration-300 font-medium text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Description courte</label>
                    <textarea
                      required
                      rows={3}
                      value={editingSlide.description}
                      onChange={(e) => setEditingSlide({ ...editingSlide, description: e.target.value })}
                      className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition-all duration-300 resize-none font-medium text-sm leading-relaxed"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Média (Vidéo ou Image)</label>
                  <div className="relative aspect-square rounded-[2rem] bg-[#F7FAFE] border-4 border-dashed border-gray-200 flex flex-col items-center justify-center overflow-hidden group hover:border-[#155DFC]/40 transition-colors">
                    {editingSlide.url ? (
                      <>
                        {editingSlide.type === "image" ? (
                          <img src={editingSlide.url} alt="Aperçu" className="w-full h-full object-cover" />
                        ) : (
                          <video src={`${editingSlide.url}#t=1`} preload="metadata" className="w-full h-full object-cover" muted playsInline />
                        )}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                          <Upload size={42} className="text-white" />
                        </div>
                      </>
                    ) : (
                      <div className="text-gray-400 text-center p-4">
                        <ImageIcon size={40} className="mx-auto mb-2" />
                        <p className="text-xs font-bold uppercase tracking-widest">Importer</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleMediaChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">État du Slide</label>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setEditingSlide({ ...editingSlide, isActive: editingSlide.isActive !== false ? false : true })}
                    className={`flex-1 py-3.5 text-center font-bold rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 ${
                      editingSlide.isActive !== false
                        ? "bg-[#00BBA7]/10 text-[#00968a] border border-[#00BBA7]/30 hover:bg-[#00BBA7]/15"
                        : "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
                    }`}
                  >
                    {editingSlide.isActive !== false ? "✓ Ce slide est Actif (Visible)" : "✕ Ce slide est Inactif (Masqué)"}
                  </button>
                  <p className="text-xs text-gray-400 flex-1 italic hidden md:block">
                    Cliquez sur le bouton pour masquer ou afficher ce média sur la page d'accueil.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  className="w-full py-4 bg-gray-950 text-white font-black rounded-full hover:bg-black transition-all shadow-xl shadow-[#155DFC]/20 uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3"
                >
                  <Save size={18} /> Enregistrer les modifications
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="w-full py-3 text-gray-400 font-bold hover:text-gray-600 transition-colors uppercase tracking-widest text-[10px]"
                >
                  Annuler la modification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionCarousel;
