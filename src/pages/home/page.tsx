import { useState } from "react";
import { Header } from '../../components/feature/Header';
import { HeroSection } from '../../components/feature/HeroSection';
import { LiveCameraSection } from '../../components/feature/LiveCamSection';
import { AboutSection } from '../../components/feature/AboutSection';
import { SurfConditionsSection } from '../../components/feature/ConditionsSection';
import SurfguruConditionsSection from '../../components/feature/SurfguruConditionsSection';
import { CommunitySection } from '../../components/feature/CommunitySection';
import { Footer } from '../../components/feature/Footer';

const translations = {
  pt: {
    heroBadge: "Ao Vivo de Cabo Ledo, Angola",
    heroTitle: "Praia dos Surfistas",
    heroSubtitle: "Paraíso do Surf Angolano",
    heroCta: "Ver Ao Vivo",
    menuCamera: "Câmera Ao Vivo",
    menuConditions: "Condições",
    menuSurfguru: "Surfguru",
    menuAbout: "Sobre",
    menuCommunity: "Comunidade",
    youtubeButton: "Ver no YouTube",
    cameraTitle: "Câmera Ao Vivo",
    cameraAlt: "Acompanhe as condições de surf em tempo real diretamente da praia de Cabo Ledo",
    conditionsTitle: "Condições de Surf",
    conditionsDescription: "Informações em tempo real sobre as condições de surf em Cabo Ledo",
    conditionsCta: "Ver Previsão Completa no Surfguru",
    conditionsCtaSubtext: "Previsão detalhada e dados em tempo real",
    conditionsWaves: "Ondas",
    conditionsWavesLabel: "Altura e período",
    conditionsWavesHeight: "1.5-2.5m",
    conditionsWavesPeriod: "Período: 10-14s",
    conditionsWind: "Vento",
    conditionsWindLabel: "Direção e velocidade",
    conditionsWindValue: "SE 15km/h",
    conditionsWindStatus: "Offshore ideal",
    conditionsTemperature: "Temperatura",
    conditionsTemperatureLabel: "Água e ar",
    conditionsTemperatureValue: "24°C",
    conditionsTemperatureWater: "Água: 22°C",
    conditionsVisibility: "Visibilidade",
    conditionsVisibilityLabel: "Condições atuais",
    conditionsVisibilityValue: "Excelente",
    conditionsVisibilityStatus: "Céu limpo",
    aboutTitle: "O Paraíso do Surf Africano",
    aboutDescription: "Cabo Ledo é reconhecido como um dos melhores spots de surf de Angola, oferecendo ondas consistentes e de qualidade mundial durante todo o ano. Localizada a cerca de 120km ao sul de Luanda, esta praia pristina combina ondas perfeitas com paisagens deslumbrantes, criando uma experiência única para surfistas de todos os níveis.",
    aboutSurfDaysLabel: "Dias de Surf/Ano",
    aboutWaveSizeLabel: "Tamanho das Ondas",
    aboutLocationTitle: "Localização Perfeita",
    aboutLocationDescription: "120km ao sul de Luanda, oferecendo ondas consistentes durante todo o ano.",
    aboutCommunityTitle: "Comunidade Global",
    aboutCommunityDescription: "Surfistas de todo o mundo visitam Cabo Ledo para surfar ondas de classe mundial.",
    aboutWavesTitle: "Ondas Premium",
    aboutWavesDescription: "Point breaks e beach breaks de qualidade para todos os níveis de experiência.",
    communityTitle: "Comunidade de Surfistas",
    communityDescription: "Junte-se à nossa comunidade apaixonada de surfistas angolanos e partilhe a sua paixão pelas ondas",
    communitySocialTitle: "Siga-nos nas Redes Sociais",
    communitySocialDescription: "Fique atualizado com as últimas condições, eventos e histórias da comunidade",
    communityAccommodationTitle: "Alojamento",
    communityAccommodationName: "Resort Carpe Diem",
    communityAccommodationDescription: "Parceiro oficial com pacotes de estadia e surf guiding personalizado para grupos e famílias.",
    communityAccommodationButton: "Reservar Quartos",
    surfguruTitle: "Previsão Surfguru",
    surfguruDescription: "Dados detalhados de surf em tempo real",
    surfguruUpdated: "Atualizado agora",
    surfguruWaveHeight: "Altura das Ondas",
    surfguruGood: "Boa",
    surfguruWind: "Vento",
    surfguruLight: "Leve",
    surfguruWaterTemp: "Temperatura da Água",
    surfguruWarm: "Quente",
    surfguruTide: "Maré",
    surfguruRising: "Subindo",
    surfguruRating: "Avaliação",
    surfguruGoodSession: "Boa Sessão",
    surfguruPeriod: "Período",
    surfguruConsistent: "Consistente",
    surfguruForecastTitle: "Previsão de 5 Dias",
    surfguruForecastSubtitle: "Condições previstas para os próximos dias",
    surfguruToday: "Hoje",
    surfguruTomorrow: "Amanhã",
    surfguruDataSource: "Fonte de dados oficial para condições de surf",
    footerDescription: "O seu portal para as melhores ondas de Angola. Acompanhe as condições em tempo real e junte-se à nossa comunidade de surfistas.",
    footerQuickLinks: "Links Rápidos",
    footerContact: "Contacto",
    footerCopyright: "Todos os direitos reservados.",
  },
  en: {
    heroBadge: "Live from Cabo Ledo, Angola",
    heroTitle: "Surfers Beach",
    heroSubtitle: "Angola's Surfing Paradise",
    heroCta: "Watch Live",
    menuCamera: "Live Camera",
    menuConditions: "Conditions",
    menuSurfguru: "Surfguru",
    menuAbout: "About",
    menuCommunity: "Community",
    youtubeButton: "Watch on YouTube",
    cameraTitle: "Live Camera",
    cameraAlt: "Follow the surf conditions in real-time directly from Cabo Ledo beach",
    conditionsTitle: "Surf Conditions",
    conditionsDescription: "Real-time information about surf conditions in Cabo Ledo",
    conditionsCta: "See Full Forecast on Surfguru",
    conditionsCtaSubtext: "Detailed forecast and real-time data",
    conditionsWaves: "Waves",
    conditionsWavesLabel: "Height and period",
    conditionsWavesHeight: "1.5-2.5m",
    conditionsWavesPeriod: "Period: 10-14s",
    conditionsWind: "Wind",
    conditionsWindLabel: "Direction and speed",
    conditionsWindValue: "SE 15km/h",
    conditionsWindStatus: "Ideal offshore",
    conditionsTemperature: "Temperature",
    conditionsTemperatureLabel: "Water and air",
    conditionsTemperatureValue: "24°C",
    conditionsTemperatureWater: "Water: 22°C",
    conditionsVisibility: "Visibility",
    conditionsVisibilityLabel: "Current conditions",
    conditionsVisibilityValue: "Excellent",
    conditionsVisibilityStatus: "Clear sky",
    aboutTitle: "Africa's Surfing Paradise",
    aboutDescription: "Cabo Ledo is recognized as one of Angola's best surf spots, offering consistent world-class waves year-round. Located about 120km south of Luanda, this pristine beach combines perfect waves with stunning landscapes, creating a unique experience for surfers of all levels.",
    aboutSurfDaysLabel: "Surf Days/Year",
    aboutWaveSizeLabel: "Wave Size",
    aboutLocationTitle: "Perfect Location",
    aboutLocationDescription: "120km south of Luanda, offering consistent waves all year round.",
    aboutCommunityTitle: "Global Community",
    aboutCommunityDescription: "Surfers from around the world visit Cabo Ledo to surf world-class waves.",
    aboutWavesTitle: "Premium Waves",
    aboutWavesDescription: "Quality point breaks and beach breaks for all experience levels.",
    communityTitle: "Surfers Community",
    communityDescription: "Join our passionate community of Angolan surfers and share your passion for the waves",
    communitySocialTitle: "Follow Us on Social Media",
    communitySocialDescription: "Stay updated with the latest conditions, events and community stories",
    communityAccommodationTitle: "Accommodation",
    communityAccommodationName: "Resort Carpe Diem",
    communityAccommodationDescription: "Official partner with customized stay and surf guiding packages for groups and families.",
    communityAccommodationButton: "Book Rooms",
    surfguruTitle: "Surfguru Forecast",
    surfguruDescription: "Detailed real-time surf data",
    surfguruUpdated: "Updated now",
    surfguruWaveHeight: "Wave Height",
    surfguruGood: "Good",
    surfguruWind: "Wind",
    surfguruLight: "Light",
    surfguruWaterTemp: "Water Temperature",
    surfguruWarm: "Warm",
    surfguruTide: "Tide",
    surfguruRising: "Rising",
    surfguruRating: "Rating",
    surfguruGoodSession: "Good Session",
    surfguruPeriod: "Period",
    surfguruConsistent: "Consistent",
    surfguruForecastTitle: "5 Day Forecast",
    surfguruForecastSubtitle: "Expected conditions for the coming days",
    surfguruToday: "Today",
    surfguruTomorrow: "Tomorrow",
    surfguruDataSource: "Official data source for surf conditions",
    footerDescription: "Your portal to Angola's best waves. Follow real-time conditions and join our community of surfers.",
    footerQuickLinks: "Quick Links",
    footerContact: "Contact",
    footerCopyright: "All rights reserved.",
  },
  fr: {
    heroBadge: "En Direct de Cabo Ledo, Angola",
    heroTitle: "Plage des Surfeurs",
    heroSubtitle: "Paradis du Surf Angolais",
    heroCta: "Voir en Direct",
    menuCamera: "Caméra en Direct",
    menuConditions: "Conditions",
    menuSurfguru: "Surfguru",
    menuAbout: "À Propos",
    menuCommunity: "Communauté",
    youtubeButton: "Voir sur YouTube",
    cameraTitle: "Caméra en Direct",
    cameraAlt: "Suivez les conditions de surf en temps réel directement depuis la plage de Cabo Ledo",
    conditionsTitle: "Conditions de Surf",
    conditionsDescription: "Informations en temps réel sur les conditions de surf à Cabo Ledo",
    conditionsCta: "Voir les Prévisions Complètes sur Surfguru",
    conditionsCtaSubtext: "Prévisions détaillées et données en temps réel",
    conditionsWaves: "Vagues",
    conditionsWavesLabel: "Hauteur et période",
    conditionsWavesHeight: "1.5-2.5m",
    conditionsWavesPeriod: "Période: 10-14s",
    conditionsWind: "Vent",
    conditionsWindLabel: "Direction et vitesse",
    conditionsWindValue: "SE 15km/h",
    conditionsWindStatus: "Offshore idéal",
    conditionsTemperature: "Température",
    conditionsTemperatureLabel: "Eau et air",
    conditionsTemperatureValue: "24°C",
    conditionsTemperatureWater: "Eau: 22°C",
    conditionsVisibility: "Visibilité",
    conditionsVisibilityLabel: "Conditions actuelles",
    conditionsVisibilityValue: "Excellente",
    conditionsVisibilityStatus: "Ciel dégagé",
    aboutTitle: "Le Paradis du Surf Africain",
    aboutDescription: "Cabo Ledo est reconnu comme l'un des meilleurs spots de surf d'Angola, offrant des vagues constantes de classe mondiale toute l'année. Située à environ 120 km au sud de Luanda, cette plage immaculée combine des vagues parfaites avec des paysages époustouflants, créant une expérience unique pour les surfeurs de tous niveaux.",
    aboutSurfDaysLabel: "Jours de Surf/An",
    aboutWaveSizeLabel: "Taille des Vagues",
    aboutLocationTitle: "Emplacement Parfait",
    aboutLocationDescription: "120 km au sud de Luanda, offrant des vagues constantes toute l'année.",
    aboutCommunityTitle: "Communauté Mondiale",
    aboutCommunityDescription: "Des surfeurs du monde entier visitent Cabo Ledo pour surfer des vagues de classe mondiale.",
    aboutWavesTitle: "Vagues Premium",
    aboutWavesDescription: "Point breaks et beach breaks de qualité pour tous les niveaux d'expérience.",
    communityTitle: "Communauté des Surfeurs",
    communityDescription: "Rejoignez notre communauté passionnée de surfeurs angolais et partagez votre passion pour les vagues",
    communitySocialTitle: "Suivez-nous sur les Réseaux Sociaux",
    communitySocialDescription: "Restez informé des dernières conditions, événements et histoires de la communauté",
    communityAccommodationTitle: "Hébergement",
    communityAccommodationName: "Resort Carpe Diem",
    communityAccommodationDescription: "Partenaire officiel avec forfaits de séjour et guidage de surf personnalisés pour groupes et familles.",
    communityAccommodationButton: "Réserver des Chambres",
    surfguruTitle: "Prévisions Surfguru",
    surfguruDescription: "Données détaillées de surf en temps réel",
    surfguruUpdated: "Mis à jour maintenant",
    surfguruWaveHeight: "Hauteur des Vagues",
    surfguruGood: "Bon",
    surfguruWind: "Vent",
    surfguruLight: "Léger",
    surfguruWaterTemp: "Température de l'Eau",
    surfguruWarm: "Chaude",
    surfguruTide: "Marée",
    surfguruRising: "Montante",
    surfguruRating: "Évaluation",
    surfguruGoodSession: "Bonne Session",
    surfguruPeriod: "Période",
    surfguruConsistent: "Constante",
    surfguruForecastTitle: "Prévisions sur 5 Jours",
    surfguruForecastSubtitle: "Conditions prévues pour les prochains jours",
    surfguruToday: "Aujourd'hui",
    surfguruTomorrow: "Demain",
    surfguruDataSource: "Source de données officielle pour les conditions de surf",
    footerDescription: "Votre portail vers les meilleures vagues d'Angola. Suivez les conditions en temps réel et rejoignez notre communauté de surfeurs.",
    footerQuickLinks: "Liens Rapides",
    footerContact: "Contact",
    footerCopyright: "Tous droits réservés.",
  },
  de: {
    heroBadge: "Live aus Cabo Ledo, Angola",
    heroTitle: "Strand der Surfer",
    heroSubtitle: "Angolas Surf-Paradies",
    heroCta: "Live Ansehen",
    menuCamera: "Live-Kamera",
    menuConditions: "Bedingungen",
    menuSurfguru: "Surfguru",
    menuAbout: "Über Uns",
    menuCommunity: "Community",
    youtubeButton: "Auf YouTube Ansehen",
    cameraTitle: "Live-Kamera",
    cameraAlt: "Verfolgen Sie die Surfbedingungen in Echtzeit direkt vom Strand Cabo Ledo",
    conditionsTitle: "Surfbedingungen",
    conditionsDescription: "Echtzeit-Informationen über die Surfbedingungen in Cabo Ledo",
    conditionsCta: "Vollständige Vorhersage auf Surfguru Ansehen",
    conditionsCtaSubtext: "Detaillierte Vorhersage und Echtzeitdaten",
    conditionsWaves: "Wellen",
    conditionsWavesLabel: "Höhe und Periode",
    conditionsWavesHeight: "1.5-2.5m",
    conditionsWavesPeriod: "Periode: 10-14s",
    conditionsWind: "Wind",
    conditionsWindLabel: "Richtung und Geschwindigkeit",
    conditionsWindValue: "SO 15km/h",
    conditionsWindStatus: "Ideales Offshore",
    conditionsTemperature: "Temperatur",
    conditionsTemperatureLabel: "Wasser und Luft",
    conditionsTemperatureValue: "24°C",
    conditionsTemperatureWater: "Wasser: 22°C",
    conditionsVisibility: "Sichtbarkeit",
    conditionsVisibilityLabel: "Aktuelle Bedingungen",
    conditionsVisibilityValue: "Ausgezeichnet",
    conditionsVisibilityStatus: "Klarer Himmel",
    aboutTitle: "Afrikas Surf-Paradies",
    aboutDescription: "Cabo Ledo ist als einer der besten Surfspots Angolas anerkannt und bietet das ganze Jahr über konstante Wellen von Weltklasse. Dieser unberührte Strand liegt etwa 120 km südlich von Luanda und kombiniert perfekte Wellen mit atemberaubenden Landschaften und schafft ein einzigartiges Erlebnis für Surfer aller Levels.",
    aboutSurfDaysLabel: "Surftage/Jahr",
    aboutWaveSizeLabel: "Wellengröße",
    aboutLocationTitle: "Perfekte Lage",
    aboutLocationDescription: "120 km südlich von Luanda, mit konstanten Wellen das ganze Jahr über.",
    aboutCommunityTitle: "Globale Gemeinschaft",
    aboutCommunityDescription: "Surfer aus der ganzen Welt besuchen Cabo Ledo, um Wellen von Weltklasse zu surfen.",
    aboutWavesTitle: "Premium-Wellen",
    aboutWavesDescription: "Hochwertige Point Breaks und Beach Breaks für alle Erfahrungsstufen.",
    communityTitle: "Surfer-Community",
    communityDescription: "Schließen Sie sich unserer leidenschaftlichen Gemeinschaft angolanischer Surfer an und teilen Sie Ihre Leidenschaft für die Wellen",
    communitySocialTitle: "Folgen Sie uns in den Sozialen Medien",
    communitySocialDescription: "Bleiben Sie auf dem Laufenden über die neuesten Bedingungen, Veranstaltungen und Community-Geschichten",
    communityAccommodationTitle: "Unterkunft",
    communityAccommodationName: "Resort Carpe Diem",
    communityAccommodationDescription: "Offizieller Partner mit maßgeschneiderten Aufenthalts- und Surf-Guiding-Paketen für Gruppen und Familien.",
    communityAccommodationButton: "Zimmer Buchen",
    surfguruTitle: "Surfguru Vorhersage",
    surfguruDescription: "Detaillierte Echtzeit-Surfdaten",
    surfguruUpdated: "Jetzt aktualisiert",
    surfguruWaveHeight: "Wellenhöhe",
    surfguruGood: "Gut",
    surfguruWind: "Wind",
    surfguruLight: "Leicht",
    surfguruWaterTemp: "Wassertemperatur",
    surfguruWarm: "Warm",
    surfguruTide: "Gezeiten",
    surfguruRising: "Steigend",
    surfguruRating: "Bewertung",
    surfguruGoodSession: "Gute Session",
    surfguruPeriod: "Periode",
    surfguruConsistent: "Konstant",
    surfguruForecastTitle: "5-Tage-Vorhersage",
    surfguruForecastSubtitle: "Erwartete Bedingungen für die kommenden Tage",
    surfguruToday: "Heute",
    surfguruTomorrow: "Morgen",
    surfguruDataSource: "Offizielle Datenquelle für Surfbedingungen",
    footerDescription: "Ihr Portal zu Angolas besten Wellen. Verfolgen Sie Echtzeitbedingungen und werden Sie Teil unserer Surfer-Community.",
    footerQuickLinks: "Schnelllinks",
    footerContact: "Kontakt",
    footerCopyright: "Alle Rechte vorbehalten.",
  },
  he: {
    heroBadge: "שידור חי מקאבו לדו, אנגולה",
    heroTitle: "חוף הגולשים",
    heroSubtitle: "גן עדן הגלישה של אנגולה",
    heroCta: "צפה בשידור חי",
    menuCamera: "מצלמה חיה",
    menuConditions: "תנאים",
    menuSurfguru: "Surfguru",
    menuAbout: "אודות",
    menuCommunity: "קהילה",
    youtubeButton: "צפה ב-YouTube",
    cameraTitle: "מצלמה חיה",
    cameraAlt: "עקוב אחר תנאי הגלישה בזמן אמת ישירות מחוף קאבו לדו",
    conditionsTitle: "תנאי גלישה",
    conditionsDescription: "מידע בזמן אמת על תנאי הגלישה בקאבו לדו",
    conditionsCta: "צפה בתחזית המלאה ב-Surfguru",
    conditionsCtaSubtext: "תחזית מפורטת ונתונים בזמן אמת",
    conditionsWaves: "גלים",
    conditionsWavesLabel: "גובה ותקופה",
    conditionsWavesHeight: "1.5-2.5m",
    conditionsWavesPeriod: "תקופה: 10-14s",
    conditionsWind: "רוח",
    conditionsWindLabel: "כיוון ומהירות",
    conditionsWindValue: "דרום-מזרח 15km/h",
    conditionsWindStatus: "אופשור אידיאלי",
    conditionsTemperature: "טמפרטורה",
    conditionsTemperatureLabel: "מים ואוויר",
    conditionsTemperatureValue: "24°C",
    conditionsTemperatureWater: "מים: 22°C",
    conditionsVisibility: "ראות",
    conditionsVisibilityLabel: "תנאים נוכחיים",
    conditionsVisibilityValue: "מעולה",
    conditionsVisibilityStatus: "שמיים בהירים",
    aboutTitle: "גן עדן הגלישה האפריקאי",
    aboutDescription: "קאבו לדו מוכר כאחד מנקודות הגלישה הטובות ביותר באנגולה, ומציע גלים עקביים ברמה עולמית לאורך כל השנה. ממוקם כ-120 ק״מ מדרום ללואנדה, חוף נקי זה משלב גלים מושלמים עם נופים מדהימים, ויוצר חוויה ייחודית לגולשים מכל הרמות.",
    aboutSurfDaysLabel: "ימי גלישה/שנה",
    aboutWaveSizeLabel: "גודל גלים",
    aboutLocationTitle: "מיקום מושלם",
    aboutLocationDescription: "120 ק״מ דרומית ללואנדה, עם גלים עקביים לאורך כל השנה.",
    aboutCommunityTitle: "קהילה עולמית",
    aboutCommunityDescription: "גולשים מכל העולם מבקרים בקאבו לדו כדי לגלוש גלים ברמה עולמית.",
    aboutWavesTitle: "גלים פרמיום",
    aboutWavesDescription: "פוינט ברייקס וביץ' ברייקס איכותיים לכל רמות הניסיון.",
    communityTitle: "קהילת גולשים",
    communityDescription: "הצטרף לקהילה הנלהבת שלנו של גולשים אנגולים ושתף את התשוקה שלך לגלים",
    communitySocialTitle: "עקוב אחרינו ברשתות החברתיות",
    communitySocialDescription: "הישאר מעודכן עם התנאים, האירועים והסיפורים האחרונים מהקהילה",
    communityAccommodationTitle: "לינה",
    communityAccommodationName: "ריזורט קרפה דיאם",
    communityAccommodationDescription: "שותף רשמי עם חבילות שהייה והדרכת גלישה מותאמות אישית לקבוצות ומשפחות.",
    communityAccommodationButton: "הזמן חדרים",
    surfguruTitle: "תחזית Surfguru",
    surfguruDescription: "נתוני גלישה מפורטים בזמן אמת",
    surfguruUpdated: "עודכן כעת",
    surfguruWaveHeight: "גובה הגלים",
    surfguruGood: "טוב",
    surfguruWind: "רוח",
    surfguruLight: "קלה",
    surfguruWaterTemp: "טמפרטורת המים",
    surfguruWarm: "חמים",
    surfguruTide: "גאות",
    surfguruRising: "עולה",
    surfguruRating: "דירוג",
    surfguruGoodSession: "סשן טוב",
    surfguruPeriod: "תקופה",
    surfguruConsistent: "עקבי",
    surfguruForecastTitle: "תחזית ל-5 ימים",
    surfguruForecastSubtitle: "תנאים צפויים לימים הקרובים",
    surfguruToday: "היום",
    surfguruTomorrow: "מחר",
    surfguruDataSource: "מקור נתונים רשמי לתנאי גלישה",
    footerDescription: "הפורטל שלך לגלים הטובים ביותר באנגולה. עקוב אחר התנאים בזמן אמת והצטרף לקהילת הגולשים שלנו.",
    footerQuickLinks: "קישורים מהירים",
    footerContact: "יצירת קשר",
    footerCopyright: "כל הזכויות שמורות.",
  },
};

export default function Home() {
  const [currentLang, setCurrentLang] = useState<keyof typeof translations>("pt");
  const t = translations[currentLang];

  return (
    <div className="min-h-screen">
      <Header 
        currentLang={currentLang} 
        onLanguageChange={(lang) => setCurrentLang(lang as keyof typeof translations)}
        menuCamera={t.menuCamera}
        menuConditions={t.menuConditions}
        menuSurfguru={t.menuSurfguru}
        menuAbout={t.menuAbout}
        menuCommunity={t.menuCommunity}
        youtubeButton={t.youtubeButton}
      />
      <main>
        <HeroSection 
          badge={t.heroBadge}
          title={t.heroTitle}
          subtitle={t.heroSubtitle}
          ctaText={t.heroCta}
        />
        <LiveCameraSection 
          title={t.cameraTitle}
          altText={t.cameraAlt}
        />
        <AboutSection 
          title={t.aboutTitle}
          description={t.aboutDescription}
          surfDaysLabel={t.aboutSurfDaysLabel}
          waveSizeLabel={t.aboutWaveSizeLabel}
          locationTitle={t.aboutLocationTitle}
          locationDescription={t.aboutLocationDescription}
          communityTitle={t.aboutCommunityTitle}
          communityDescription={t.aboutCommunityDescription}
          wavesTitle={t.aboutWavesTitle}
          wavesDescription={t.aboutWavesDescription}
        />
        <SurfguruConditionsSection 
          title={t.surfguruTitle}
          description={t.surfguruDescription}
          updated={t.surfguruUpdated}
          waveHeight={t.surfguruWaveHeight}
          good={t.surfguruGood}
          wind={t.surfguruWind}
          light={t.surfguruLight}
          waterTemp={t.surfguruWaterTemp}
          warm={t.surfguruWarm}
          tide={t.surfguruTide}
          rising={t.surfguruRising}
          rating={t.surfguruRating}
          goodSession={t.surfguruGoodSession}
          period={t.surfguruPeriod}
          consistent={t.surfguruConsistent}
          forecastTitle={t.surfguruForecastTitle}
          forecastSubtitle={t.surfguruForecastSubtitle}
          today={t.surfguruToday}
          tomorrow={t.surfguruTomorrow}
          dataSource={t.surfguruDataSource}
        />
        <SurfConditionsSection 
          title={t.conditionsTitle}
          description={t.conditionsDescription}
          ctaText={t.conditionsCta}
          ctaSubtext={t.conditionsCtaSubtext}
          waves={t.conditionsWaves}
          wavesLabel={t.conditionsWavesLabel}
          wavesHeight={t.conditionsWavesHeight}
          wavesPeriod={t.conditionsWavesPeriod}
          wind={t.conditionsWind}
          windLabel={t.conditionsWindLabel}
          windValue={t.conditionsWindValue}
          windStatus={t.conditionsWindStatus}
          temperature={t.conditionsTemperature}
          temperatureLabel={t.conditionsTemperatureLabel}
          temperatureValue={t.conditionsTemperatureValue}
          temperatureWater={t.conditionsTemperatureWater}
          visibility={t.conditionsVisibility}
          visibilityLabel={t.conditionsVisibilityLabel}
          visibilityValue={t.conditionsVisibilityValue}
          visibilityStatus={t.conditionsVisibilityStatus}
        />
        <CommunitySection 
          title={t.communityTitle}
          description={t.communityDescription}
          socialTitle={t.communitySocialTitle}
          socialDescription={t.communitySocialDescription}
          accommodationTitle={t.communityAccommodationTitle}
          accommodationName={t.communityAccommodationName}
          accommodationDescription={t.communityAccommodationDescription}
          accommodationButton={t.communityAccommodationButton}
        />
      </main>
      <Footer 
        description={t.footerDescription}
        quickLinks={t.footerQuickLinks}
        menuCamera={t.menuCamera}
        menuConditions={t.menuConditions}
        menuAbout={t.menuAbout}
        menuCommunity={t.menuCommunity}
        contactTitle={t.footerContact}
        copyright={t.footerCopyright}
      />
    </div>
  );
}
