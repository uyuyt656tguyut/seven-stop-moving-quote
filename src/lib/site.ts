import hero from "@/assets/hero.jpg.asset.json";
import boxes from "@/assets/boxes.jpg.asset.json";
import couple from "@/assets/couple.jpg.asset.json";
import truck from "@/assets/truck.jpg.asset.json";
import office from "@/assets/office.jpg.asset.json";
import cleaning from "@/assets/cleaning.jpg.asset.json";
import clearing from "@/assets/clearing.jpg.asset.json";
import painting from "@/assets/painting.jpg.asset.json";
import team from "@/assets/team.jpg.asset.json";

export const COMPANY = {
  name: "[Firmenname]",
  phone: "+49 000 0000000",
  whatsapp: "490000000000",
  email: "info@firmenname.de",
  address: "Musterstraße 1, 00000 Musterstadt",
  hours: [
    ["Mo – Fr", "08:00 – 18:00"],
    ["Samstag", "09:00 – 14:00"],
    ["Sonntag", "Geschlossen"],
  ] as const,
};

export const IMAGES = { hero: hero.url, boxes: boxes.url, couple: couple.url, truck: truck.url, team: team.url };

export type Service = { slug: string; title: string; short: string; image: string; points: string[]; text: string };

export const SERVICES: Service[] = [
  { slug: "privatumzuege", title: "Privatumzüge", image: couple.url, short: "Ihr Umzug in die neue Wohnung – sorgfältig geplant und sicher durchgeführt.", text: "Vom Einpacken bis zum Aufstellen der Möbel im neuen Zuhause: Wir übernehmen Ihren privaten Umzug mit erfahrenem Team, passenden Fahrzeugen und hochwertigem Verpackungsmaterial.", points: ["Persönliche Besichtigung & Festpreis", "Möbelabbau und -aufbau", "Schutz für empfindliche Gegenstände", "Halteverbotszone auf Wunsch"] },
  { slug: "fernumzuege", title: "Fernumzüge", image: truck.url, short: "Deutschlandweit und ins europäische Ausland – zuverlässig und termintreu.", text: "Auch über große Distanzen bleibt Ihr Hab und Gut in sicheren Händen. Wir planen Route, Zeitfenster und Ladung so, dass alles pünktlich und unversehrt ankommt.", points: ["Deutschland- und europaweit", "Feste Ansprechperson", "Versicherter Transport", "Pünktliche Zustellung"] },
  { slug: "firmenumzuege", title: "Firmenumzüge", image: office.url, short: "Büro- und Geschäftsumzüge mit minimaler Ausfallzeit für Ihr Unternehmen.", text: "Wir verlegen Arbeitsplätze, Akten und Technik effizient – auf Wunsch am Wochenende, damit Ihr Betrieb ohne Unterbrechung weiterläuft.", points: ["Umzug außerhalb der Geschäftszeiten", "IT- und Aktentransport", "Etikettier- und Raumplan", "Entsorgung alter Möbel"] },
  { slug: "verpackung-auspackservice", title: "Verpackung & Auspackservice", image: boxes.url, short: "Wir packen professionell ein – und im neuen Zuhause wieder aus.", text: "Geschirr, Bücher, Kleidung oder Kunst: Mit dem richtigen Material und Erfahrung verpacken wir alles bruchsicher und räumen es am Ziel wieder ein.", points: ["Umzugskartons & Material", "Bruchsichere Verpackung", "Kleiderboxen", "Einräumen am Zielort"] },
  { slug: "reinigung", title: "Reinigung", image: cleaning.url, short: "Endreinigung und Übergabereinigung für eine reibungslose Wohnungsübergabe.", text: "Wir hinterlassen Ihre alte Wohnung besenrein oder komplett gereinigt – bereit für die Übergabe an den Vermieter.", points: ["Übergabereinigung", "Fenster & Böden", "Küche & Bad", "Abnahmegarantie"] },
  { slug: "entruempelung", title: "Entrümpelung", image: clearing.url, short: "Keller, Dachboden oder ganze Wohnung – schnell, diskret und umweltgerecht.", text: "Wir räumen aus, sortieren und entsorgen fachgerecht. Verwertbares wird gespendet oder recycelt.", points: ["Wohnungsauflösung", "Keller & Dachboden", "Fachgerechte Entsorgung", "Besenreine Übergabe"] },
  { slug: "malerarbeiten", title: "Malerarbeiten", image: painting.url, short: "Frische Wände vor dem Einzug oder für die Rückgabe Ihrer Wohnung.", text: "Saubere Malerarbeiten aus einer Hand: Wände, Decken und Türen – abgestimmt auf Ihren Umzugstermin.", points: ["Wände & Decken streichen", "Abdeck- und Schutzarbeiten", "Schönheitsreparaturen", "Termingerecht zum Umzug"] },
];

export const TESTIMONIALS = [
  { name: "Sabine K.", place: "Privatumzug", text: "Pünktlich, freundlich und unglaublich sorgfältig. Kein einziger Kratzer an den Möbeln – sehr empfehlenswert!" },
  { name: "Markus T.", place: "Firmenumzug", text: "Unser Büro war am Montag wieder voll einsatzbereit. Die Planung war top und die Kommunikation hervorragend." },
  { name: "Leyla A.", place: "Umzug & Reinigung", text: "Umzug und Endreinigung aus einer Hand – die Wohnungsübergabe lief problemlos. Vielen Dank an das Team!" },
  { name: "Thomas R.", place: "Fernumzug", text: "Von Hamburg nach München ohne Stress. Fairer Preis und alles kam pünktlich an." },
];
