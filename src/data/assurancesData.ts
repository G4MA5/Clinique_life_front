export interface Assurance {
  id: number;
  name: string;
  logo: string;
}

const REMOVED_ASSURANCES = new Set([
  "awoundjo",
  "biam",
  "cimef",
  "cimef assurance",
  "maeci",
  "sipro",
  "sipromed",
  "cipromed",
]);

export const initialAssurances: Assurance[] = [
  { id: 1, name: "Allianz", logo: "/assurances/Allianz.png" },
  { id: 2, name: "Amsa", logo: "/assurances/Amsa.png" },
  { id: 3, name: "Ankara", logo: "/assurances/Ankara.png" },
  { id: 4, name: "Ascoma", logo: "/assurances/Ascoma.png" },
  { id: 5, name: "Atlantique", logo: "/assurances/Atlantique.png" },
  { id: 9, name: "CNPS", logo: "/assurances/CNPS.png" },
  { id: 10, name: "ERMA", logo: "/assurances/ERMA.png" },
  { id: 11, name: "GAMCA", logo: "/assurances/GAMCA.png" },
  { id: 12, name: "GESTOCI", logo: "/assurances/GESTOCI.png" },
  { id: 13, name: "GGA", logo: "/assurances/GGA.png" },
  { id: 14, name: "GOLDEN", logo: "/assurances/GOLDEN.png" },
  { id: 15, name: "Henner", logo: "/assurances/Henner.png" },
  { id: 16, name: "IIPS", logo: "/assurances/IIPS.png" },
  { id: 17, name: "INTER", logo: "/assurances/INTER.png" },
  { id: 18, name: "Jayme", logo: "/assurances/Jayme.png" },
  { id: 19, name: "KESCARS", logo: "/assurances/KESCARS.png" },
  { id: 20, name: "MADGI", logo: "/assurances/MADGI.png" },
  { id: 22, name: "MCI", logo: "/assurances/MCI.png" },
  { id: 23, name: "MGS", logo: "/assurances/MGS.png" },
  { id: 24, name: "MUGAS", logo: "/assurances/MUGAS.png" },
  { id: 25, name: "MUNASSUR", logo: "/assurances/MUNASSUR.png" },
  { id: 26, name: "MUPEMENET", logo: "/assurances/MUPEMENET.png" },
  { id: 27, name: "MUSATRAP", logo: "/assurances/MUSATRAP.png" },
  { id: 28, name: "Medexa", logo: "/assurances/Medexa.png" },
  { id: 29, name: "NAOURA", logo: "/assurances/NAOURA.png" },
  { id: 30, name: "NSIA", logo: "/assurances/NSIA.png" },
  { id: 31, name: "Novelia", logo: "/assurances/Novelia.png" },
  { id: 32, name: "OLEA", logo: "/assurances/OLEA.png" },
  { id: 33, name: "SCA", logo: "/assurances/SCA.png" },
  { id: 34, name: "SEVEN", logo: "/assurances/SEVEN.png" },
  { id: 35, name: "SUNU", logo: "/assurances/SUNU.png" },
  { id: 36, name: "SYNACASS", logo: "/assurances/SYNACASS.png" },
  { id: 37, name: "Serenity", logo: "/assurances/Serenity.png" },
  { id: 39, name: "Transvie", logo: "/assurances/Transvie.png" },
  { id: 40, name: "Utrep", logo: "/assurances/Utrep.png" },
  { id: 41, name: "VITASANTE", logo: "/assurances/VITASANTE.png" },
  { id: 42, name: "Vitalis", logo: "/assurances/Vitalis.png" },
  { id: 43, name: "Willis", logo: "/assurances/Willis.png" },
];

export function loadAssurances(): Assurance[] {
  try {
    const saved = localStorage.getItem("assurances");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        if (typeof parsed[0] === "object" && parsed[0] !== null && "name" in parsed[0]) {
          const cleaned = parsed.filter(
            (a: Assurance) => !REMOVED_ASSURANCES.has(a.name.trim().toLowerCase())
          );
          if (cleaned.length !== parsed.length) {
            localStorage.setItem("assurances", JSON.stringify(cleaned));
          }
          return cleaned;
        } else {
          localStorage.removeItem("assurances");
        }
      }
    }
  } catch (e) {
    console.error("Error loading assurances:", e);
  }
  return initialAssurances;
}
