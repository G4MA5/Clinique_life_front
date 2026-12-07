import React, { useState, useEffect } from "react";
import { Users, UserPlus, Edit, Trash2, Save, X, Upload, Image as ImageIcon, BriefcaseBusiness, Clock, UserRound } from "lucide-react";
import { initialAdminTeam, initialSpecialists, AdminTeamMember, Specialist } from "../../data/teamData";

const GestionEquipe: React.FC = () => {
  const [tab, setTab] = useState<"admin" | "specialists">("admin");
  const [adminTeam, setAdminTeam] = useState<AdminTeamMember[]>([]);
  const [specialists, setSpecialists] = useState<Specialist[]>([]);
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    try {
      const savedAdmin = localStorage.getItem("adminTeam");
      const savedSpecs = localStorage.getItem("specialists");
      setAdminTeam(savedAdmin ? JSON.parse(savedAdmin) : initialAdminTeam);
      setSpecialists(savedSpecs ? JSON.parse(savedSpecs) : initialSpecialists);
    } catch {
      setAdminTeam(initialAdminTeam);
      setSpecialists(initialSpecialists);
    }
  }, []);

  const saveToStorage = (newAdmin: AdminTeamMember[], newSpecs: Specialist[]) => {
    localStorage.setItem("adminTeam", JSON.stringify(newAdmin));
    localStorage.setItem("specialists", JSON.stringify(newSpecs));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingMember({ ...editingMember, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === "admin") {
      const cleaned: AdminTeamMember = {
        ...editingMember,
        education: (editingMember.education || []).map((x: string) => x.trim()).filter(Boolean),
        responsibilities: (editingMember.responsibilities || []).map((x: string) => x.trim()).filter(Boolean),
      };
      const updated = cleaned.id
        ? adminTeam.map((m) => (m.id === cleaned.id ? cleaned : m))
        : [...adminTeam, { ...cleaned, id: Date.now() }];
      setAdminTeam(updated);
      saveToStorage(updated, specialists);
    } else {
      const cleaned: Specialist = {
        ...editingMember,
        qualifications: (editingMember.qualifications || []).map((x: string) => x.trim()).filter(Boolean),
        languages: (editingMember.languages || []).map((x: string) => x.trim()).filter(Boolean),
      };
      const updated = cleaned.id
        ? specialists.map((s) => (s.id === cleaned.id ? cleaned : s))
        : [...specialists, { ...cleaned, id: Date.now() }];
      setSpecialists(updated);
      saveToStorage(adminTeam, updated);
    }
    setShowForm(false);
    setEditingMember(null);
  };

  const deleteMember = (id: number) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce membre ?")) return;
    if (tab === "admin") {
      const updated = adminTeam.filter((m) => m.id !== id);
      setAdminTeam(updated);
      saveToStorage(updated, specialists);
    } else {
      const updated = specialists.filter((s) => s.id !== id);
      setSpecialists(updated);
      saveToStorage(adminTeam, updated);
    }
  };

  const startAdd = () => {
    setEditingMember(
      tab === "admin"
        ? {
            name: "",
            role: "",
            specialty: "",
            experience: "",
            phone: "",
            email: "",
            image: "",
            responsibilities: [],
            education: [],
          }
        : {
            name: "",
            title: "",
            specialty: "",
            experience: "",
            phone: "",
            email: "",
            image: "",
            bio: "",
            qualifications: [],
            languages: ["Français"],
            schedule: "",
            iconBg: "bg-[#155DFC]",
          }
    );
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Users size={28} className="text-[#155DFC]" /> Gestion de l'Équipe
        </h1>
        <button
          onClick={startAdd}
          className="bg-gray-950 text-white px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-black transition text-sm font-semibold"
        >
          <UserPlus size={18} /> Ajouter {tab === "admin" ? "un membre" : "un spécialiste"}
        </button>
      </div>

      <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b">
          <button
            onClick={() => setTab("admin")}
            className={`flex-1 py-4 text-sm font-bold transition-all ${
              tab === "admin"
                ? "text-[#155DFC] border-b-2 border-[#155DFC] bg-[#F1F6FB]"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Équipe Administrative ({adminTeam.length})
          </button>
          <button
            onClick={() => setTab("specialists")}
            className={`flex-1 py-4 text-sm font-bold transition-all ${
              tab === "specialists"
                ? "text-[#00968a] border-b-2 border-[#00BBA7] bg-[#00BBA7]/10"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Spécialistes ({specialists.length})
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(tab === "admin" ? adminTeam : specialists).map((member: any) => (
              <div key={member.id} className="border border-gray-100 rounded-[28px] p-5 flex flex-col gap-4 hover:shadow-md transition bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#F1F6FB] border border-gray-100 shrink-0">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
                    ) : (
                      <div className="w-full h-full grid place-items-center bg-[linear-gradient(135deg,#155DFC_0%,#00BBA7_100%)] text-white">
                        <UserRound size={28} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 truncate">{member.name}</h3>
                    <p className="text-xs text-[#155DFC] font-semibold line-clamp-1">
                      {tab === "admin" ? member.role : member.title}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{member.specialty}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-500">
                  {member.experience && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F6FB] px-2.5 py-1 font-semibold text-[#155DFC]">
                      <BriefcaseBusiness size={12} /> {member.experience}
                    </span>
                  )}
                  {tab === "specialists" && member.schedule && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#00BBA7]/10 px-2.5 py-1 font-medium text-[#00968a] truncate max-w-full">
                      <Clock size={12} className="shrink-0" /> <span className="truncate">{member.schedule}</span>
                    </span>
                  )}
                </div>

                <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
                  <button
                    onClick={() => {
                      setEditingMember({ ...member });
                      setShowForm(true);
                    }}
                    className="flex-1 py-2.5 bg-[#F7FAFE] text-gray-700 rounded-xl hover:bg-gray-950 hover:text-white transition flex items-center justify-center gap-2 text-xs font-bold"
                  >
                    <Edit size={14} /> Modifier
                  </button>
                  <button
                    onClick={() => deleteMember(member.id)}
                    className="py-2.5 px-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition flex items-center justify-center"
                    title="Supprimer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showForm && editingMember && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">
                {editingMember?.id ? "Modifier" : "Ajouter"}{" "}
                {tab === "admin" ? "un membre administratif" : "un spécialiste"}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-[#F1F6FB] rounded-full">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase">Nom Complet *</label>
                  <input
                    required
                    type="text"
                    value={editingMember.name || ""}
                    onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase">
                    {tab === "admin" ? "Poste / Rôle *" : "Titre *"}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={tab === "admin" ? "Ex: Directeur Administratif et Financier" : "Ex: Gynécologue-Obstétricien"}
                    value={tab === "admin" ? editingMember.role || "" : editingMember.title || ""}
                    onChange={(e) =>
                      setEditingMember(
                        tab === "admin"
                          ? { ...editingMember, role: e.target.value }
                          : { ...editingMember, title: e.target.value }
                      )
                    }
                    className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase">Spécialité *</label>
                  <input
                    required
                    type="text"
                    value={editingMember.specialty || ""}
                    onChange={(e) => setEditingMember({ ...editingMember, specialty: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase">Expérience *</label>
                  <input
                    required
                    type="text"
                    placeholder={tab === "admin" ? "Ex: 12 ans" : "Ex: 15 ans d'expérience"}
                    value={editingMember.experience || ""}
                    onChange={(e) => setEditingMember({ ...editingMember, experience: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase">Téléphone *</label>
                  <input
                    required
                    type="text"
                    value={editingMember.phone || ""}
                    onChange={(e) => setEditingMember({ ...editingMember, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase">Email *</label>
                  <input
                    required
                    type="email"
                    value={editingMember.email || ""}
                    onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                  />
                </div>

                {tab === "specialists" && (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-400 uppercase">Horaires de consultation</label>
                      <input
                        type="text"
                        placeholder="Ex: Lun - Ven : 8h00 - 17h00"
                        value={editingMember.schedule || ""}
                        onChange={(e) => setEditingMember({ ...editingMember, schedule: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-400 uppercase">Langues parlées (séparées par virgule)</label>
                      <input
                        type="text"
                        placeholder="Ex: Français, Anglais"
                        value={(editingMember.languages || []).join(", ")}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            languages: e.target.value.split(",").map((l) => l.trim()),
                          })
                        }
                        className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition"
                      />
                    </div>
                  </>
                )}

                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">
                    {tab === "admin" ? "Formation (une par ligne)" : "Qualifications & Diplômes (une par ligne)"}
                  </label>
                  <textarea
                    rows={3}
                    value={
                      tab === "admin"
                        ? (editingMember.education || []).join("\n")
                        : (editingMember.qualifications || []).join("\n")
                    }
                    onChange={(e) =>
                      setEditingMember(
                        tab === "admin"
                          ? { ...editingMember, education: e.target.value.split("\n") }
                          : { ...editingMember, qualifications: e.target.value.split("\n") }
                      )
                    }
                    placeholder="Séparez chaque diplôme ou formation par un retour à la ligne"
                    className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition resize-none"
                  />
                </div>

                {tab === "admin" && (
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Responsabilités (une par ligne)</label>
                    <textarea
                      rows={3}
                      value={(editingMember.responsibilities || []).join("\n")}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, responsibilities: e.target.value.split("\n") })
                      }
                      placeholder="Séparez chaque responsabilité par un retour à la ligne"
                      className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition resize-none"
                    />
                  </div>
                )}

                {tab === "specialists" && (
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Biographie</label>
                    <textarea
                      rows={3}
                      value={editingMember.bio || ""}
                      onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F7FAFE] border-2 border-transparent focus:border-[#155DFC] focus:bg-white rounded-2xl outline-none transition resize-none"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Photo du membre</label>
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-2xl bg-[#F7FAFE] border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden group relative shrink-0">
                    {editingMember.image ? (
                      <>
                        <img src={editingMember.image} alt="Preview" className="w-full h-full object-cover object-top" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                          <Upload size={18} className="text-white" />
                        </div>
                      </>
                    ) : (
                      <ImageIcon size={28} className="text-gray-300" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-gray-700">Changer la photo</p>
                    <p className="text-xs text-gray-400">PNG, JPG ou WebP. Max 2MB.</p>
                    <button
                      type="button"
                      onClick={() => document.getElementById("fileInput")?.click()}
                      className="text-xs font-bold text-[#155DFC] hover:underline mt-1"
                    >
                      Parcourir les fichiers
                    </button>
                    <input
                      id="fileInput"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3.5 bg-[#F1F6FB] text-gray-600 font-bold rounded-full hover:bg-gray-200 transition uppercase tracking-widest text-[11px]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-3.5 bg-gray-950 text-white font-bold rounded-full hover:bg-black transition shadow-lg shadow-[#155DFC]/10 uppercase tracking-widest text-[11px] flex items-center justify-center gap-2"
                >
                  <Save size={16} /> Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionEquipe;
