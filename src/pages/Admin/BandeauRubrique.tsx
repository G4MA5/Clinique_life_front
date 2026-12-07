import React from "react";

// Bandeau d'en-tête de chaque rubrique de l'admin : dégradé du site + description (sans photo)
const rubriques: Record<string, string> = {
  "Rendez-vous": "Suivez, confirmez et organisez les rendez-vous des patients.",
  Messages: "Lisez et traitez les messages envoyés depuis le formulaire de contact.",
  Recrutement: "Examinez les candidatures reçues et suivez leur avancement.",
  "Gestion contenu": "Mettez à jour les services et les articles publiés sur le site.",
  "Gestion admins": "Gérez les comptes qui ont accès à l'espace d'administration.",
  "Popup d'accueil": "Personnalisez l'annonce qui s'affiche à l'arrivée sur le site.",
  Équipe: "Mettez à jour l'équipe administrative et les spécialistes.",
  Carrousel: "Choisissez les visuels et messages du haut de la page d'accueil.",
  Assurances: "Gérez la liste des assurances et partenaires affichés sur le site.",
  Newsletter: "Rédigez et envoyez vos campagnes aux abonnés de la newsletter.",
  "Mot de passe": "Modifiez le mot de passe de votre compte administrateur.",
};

const BandeauRubrique: React.FC<{ titre: string; icon: React.ReactNode }> = ({ titre, icon }) => {
  const description = rubriques[titre];
  if (!description) return null;
  return (
    <div className="relative mb-6 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#155DFC_0%,#00BBA7_100%)] text-white">
      <span className="pointer-events-none absolute -left-16 -bottom-20 w-64 h-64 rounded-full border border-white/20 anim-ring" />
      <span className="pointer-events-none absolute -left-4 -bottom-10 w-40 h-40 rounded-full border border-white/25 anim-ring anim-ring-delay" />

      <div className="relative p-6 md:p-8 max-w-2xl">
        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-white text-[#155DFC] shadow-lg [&>svg]:w-5 [&>svg]:h-5">{icon}</span>
        <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight">{titre}</h2>
        <p className="mt-2 text-white/85">{description}</p>
      </div>
    </div>
  );
};

export default BandeauRubrique;
