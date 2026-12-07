import React, { useState } from "react";
import { Save, Image as ImageIcon, Eye, Power, Megaphone, Info, X, ArrowRight, Sparkles, CalendarDays, CheckCircle2 } from "lucide-react";
import medecinImg from "../../assets/Medecin.jpg";
import Logo from "../../assets/life.png";

const PopupManager: React.FC = () => {
  const [isActive, setIsActive] = useState(true);
  const [title, setTitle] = useState("Nouveau : Service de Télémédecine 24/7");
  const [date, setDate] = useState("5 Mars 2026");
  const [buttonLink, setButtonLink] = useState("/blog/lire");
  const [imagePreview, setImagePreview] = useState<string>(medecinImg);
  const [popupType, setPopupType] = useState<"pub" | "info">("pub");
  const [message, setMessage] = useState(
    "Consultez nos médecins spécialistes depuis chez vous en toute sécurité et à tout moment."
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    try {
      localStorage.setItem(
        "announcementPopup",
        JSON.stringify({ isActive, title, date, buttonLink, image: imagePreview, type: popupType, message })
      );
    } catch {
      /* ignore */
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Configuration Form */}
        <div className="xl:col-span-6 space-y-6">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Power size={20} className="text-[#155DFC]" /> État de la popup
              </h3>
              <button
                type="button"
                onClick={() => setIsActive(!isActive)}
                className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                  isActive ? "bg-[#00BBA7]" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300 ${
                    isActive ? "translate-x-8" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Type de Popup</label>
                <div className="flex p-1 bg-[#F1F6FB] rounded-[28px] w-full max-w-sm">
                  <button
                    type="button"
                    onClick={() => setPopupType("pub")}
                    className={`flex-1 py-2.5 px-4 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      popupType === "pub"
                        ? "bg-white text-[#155DFC] shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <Megaphone size={16} /> Publicité
                  </button>
                  <button
                    type="button"
                    onClick={() => setPopupType("info")}
                    className={`flex-1 py-2.5 px-4 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      popupType === "info"
                        ? "bg-white text-[#155DFC] shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <Info size={16} /> Information
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Titre de l'annonce</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition-all font-bold text-gray-800"
                  placeholder="Ex: Nouveau Service..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Date affichée</label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Photo à gauche</label>
                  <input
                    type="file"
                    id="popup-image"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  <label
                    htmlFor="popup-image"
                    className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-dashed border-gray-200 hover:border-[#155DFC] hover:bg-white rounded-2xl transition-all flex items-center justify-center gap-2 text-gray-500 font-bold text-sm group cursor-pointer"
                  >
                    <ImageIcon size={18} className="group-hover:text-[#155DFC]" />
                    Changer l'image
                  </label>
                </div>
              </div>

              {popupType === "pub" && (
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Lien du bouton « Lire l'article »</label>
                  <input
                    type="text"
                    value={buttonLink}
                    onChange={(e) => setButtonLink(e.target.value)}
                    className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition-all font-medium text-[#155DFC]"
                    placeholder="/blog/lire ou https://..."
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Message de l'annonce</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-5 py-3.5 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-800 resize-none"
                  placeholder="Écrivez votre message ici..."
                />
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {savedNotice && (
                <div className="flex items-center justify-center gap-2 rounded-2xl bg-[#00BBA7]/15 text-[#00968a] py-2.5 px-4 text-sm font-semibold">
                  <CheckCircle2 size={16} /> Configuration de la popup enregistrée !
                </div>
              )}
              <button
                type="button"
                onClick={handleSave}
                className="w-full py-4 bg-gray-950 hover:bg-black text-white font-bold rounded-full shadow-xl shadow-[#155DFC]/10 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs"
              >
                <Save size={18} /> Enregistrer les modifications
              </button>
            </div>
          </div>
        </div>

        {/* Aperçu en direct fidèle à AnnouncementPopup.tsx */}
        <div className="xl:col-span-6">
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 sticky top-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Eye size={20} className="text-[#00BBA7]" /> Aperçu en direct
              </h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isActive ? "bg-[#00BBA7]/15 text-[#00968a]" : "bg-gray-100 text-gray-500"
                }`}
              >
                {isActive ? "Active sur le site" : "Désactivée"}
              </span>
            </div>

            {/* Fond simulé de l'overlay */}
            <div className={`rounded-[28px] bg-gray-950/50 backdrop-blur-sm p-4 sm:p-5 transition-opacity ${isActive ? "opacity-100" : "opacity-50"}`}>
              <div className="relative w-full overflow-hidden rounded-[26px] bg-white shadow-2xl grid grid-cols-1 sm:grid-cols-[0.95fr_1.15fr]">
                {/* Photo à gauche + Logo Clinique Life */}
                <div className="relative h-44 sm:h-auto sm:min-h-[300px] overflow-hidden bg-slate-100">
                  {imagePreview ? (
                    <img src={imagePreview} alt={title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs font-medium">
                      Aucune image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#155DFC]/70 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-white/10" />
                  <span className="absolute left-3.5 bottom-3.5 grid place-items-center w-11 h-11 rounded-xl bg-white shadow-lg">
                    <img src={Logo} alt="Clinique Life" className="w-8 h-8 object-contain" />
                  </span>
                </div>

                {/* Contenu à droite */}
                <div className="relative p-5 sm:p-6 flex flex-col overflow-hidden">
                  <span className="pointer-events-none absolute -right-12 -top-12 w-40 h-40 rounded-full border border-[#155DFC]/10" />

                  <span className="absolute top-3.5 right-3.5 grid place-items-center w-8 h-8 rounded-full bg-[#F1F6FB] text-gray-950">
                    <X size={15} />
                  </span>

                  <div className="relative flex flex-wrap items-center gap-1.5 pr-9">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[linear-gradient(135deg,#155DFC_0%,#00BBA7_100%)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      <Sparkles size={10} /> Nouveauté
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F6FB] px-2.5 py-0.5 text-[10px] font-semibold text-gray-500">
                      <CalendarDays size={10} /> {date || "Date"}
                    </span>
                  </div>

                  <h4 className="relative mt-4 text-lg sm:text-xl font-bold tracking-tight leading-tight text-gray-950">
                    {title || "Titre de l'annonce"}
                  </h4>
                  <p className="relative mt-2.5 text-xs sm:text-sm text-gray-500 leading-relaxed line-clamp-4">
                    {message || "Message de l'annonce..."}
                  </p>

                  <div className="relative mt-auto pt-6">
                    {popupType === "pub" ? (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-2 rounded-full bg-gray-950 pl-4 pr-1 py-1 text-xs font-semibold text-white">
                          Lire l'article
                          <span className="grid place-items-center w-7 h-7 rounded-full bg-white text-gray-950">
                            <ArrowRight size={13} />
                          </span>
                        </span>
                        <span className="px-2 py-2 text-xs font-semibold text-gray-500">Plus tard</span>
                      </div>
                    ) : (
                      <span className="block w-full text-center rounded-full bg-gray-950 py-2.5 text-xs font-semibold text-white">
                        Fermer
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-400 text-center font-medium">
              Mode :{" "}
              <span className="text-[#155DFC] font-bold">
                {popupType === "pub" ? "Publicité (Lire l'article + Plus tard)" : "Information (Bouton Fermer)"}
              </span>
              {popupType === "pub" && (
                <>
                  {" · "}Lien : <span className="text-gray-600">{buttonLink || "Aucun"}</span>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupManager;
