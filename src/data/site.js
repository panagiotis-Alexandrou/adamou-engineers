export const brand = {
  name: "Adamou Engineers",
  line: "Refrigeration & Mechanical Installations",
};

export const nav = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  {
    to: "/refrigeration",
    label: "Refrigeration",
    children: [
      { to: "/refrigeration/cold-rooms", label: "Cold Rooms" },
      { to: "/refrigeration/commercial", label: "Commercial Refrigeration" },
      { to: "/service", label: "Service & Maintenance" },
    ],
  },
  {
    to: "/mechanical",
    label: "Mechanical Installations",
    children: [
      { to: "/mechanical/air-conditioning", label: "Air Conditioning" },
      { to: "/mechanical/heating", label: "Heating" },
    ],
  },
  { to: "/projects", label: "Projects" },
  { to: "/clients", label: "Our Clients" },
  { to: "/contact", label: "Contact" },
];

export const reasons = [
  { value: "35 Years", label: "Εμπειρίας και τεχνογνωσίας" },
  { value: "24/7", label: "Τεχνική υποστήριξη ψύξης", to: "/service" },
  { value: "Qualified Personnel", label: "Πλήρως καταρτισμένο προσωπικό" },
  { value: "Energy Efficiency", label: "Σεβασμός στην ενέργεια και στο περιβάλλον", energy: true },
];

export const industries = ["Supermarkets", "Hotels", "Bakeries", "Butcher Shops", "Food Industry", "Food Storage"];

export const values = [
  { title: "Quality", text: "Προσοχή σε κάθε κατασκευαστική λεπτομέρεια." },
  { title: "Innovation", text: "Συνεχής εξέλιξη και σύγχρονη τεχνολογία." },
  { title: "Sustainability", text: "Υπεύθυνη αξιοποίηση της ενέργειας.", energy: true },
  { title: "Commitment", text: "Δίπλα στον πελάτη και μετά την παράδοση." },
];

export const coldSteps = [
  { n: "01", title: "Design", text: "Μελέτη και μετρήσεις." },
  { n: "02", title: "Construction", text: "Πάνελ και πόρτες." },
  { n: "03", title: "Installation", text: "Ψυκτικός εξοπλισμός." },
  { n: "04", title: "Automation", text: "Έλεγχος και ρυθμίσεις." },
  { n: "05", title: "Testing", text: "Δοκιμές λειτουργίας." },
  { n: "06", title: "Completion", text: "Ολοκληρωμένη παράδοση." },
];

export const coldTech = [
  { title: "Energy Efficiency", text: "Περιορισμός της ενεργειακής κατανάλωσης.", energy: true },
  { title: "Adaptive Capacity", text: "Ρύθμιση ψυκτικής ισχύος ανάλογα με τις ανάγκες." },
  { title: "EVI Technology", text: "Βελτιωμένη απόδοση σε εφαρμογές κατάψυξης." },
  { title: "Low Noise", text: "Περιορισμένος θόρυβος και κραδασμοί." },
  { title: "Intelligent Control", text: "Ηλεκτρονικός έλεγχος και διαγνωστικές λειτουργίες." },
  { title: "Reliability", text: "Ενσωματωμένες λειτουργίες προστασίας." },
  { title: "Smart Fan Control", text: "Αυτόματη διαχείριση ταχύτητας ανεμιστήρων." },
  { title: "High Ambient Performance", text: "Επιλογή εξοπλισμού για το κυπριακό κλίμα." },
  { title: "Environmental Responsibility", text: "Λύσεις με μειωμένο περιβαλλοντικό αντίκτυπο.", energy: true },
];

export const projects = [
  {
    slug: "chilled-room",
    title: "Chilled Room",
    homeTitle: "Cold Room",
    category: "Cold Rooms",
    filter: "Cold Rooms",
    image: "/media/cold-room.jpg",
    summary: "Θάλαμος συντήρησης, σχεδιασμένος γύρω από το προϊόν και την καθημερινή λειτουργία.",
    body: "Ο θάλαμος κρατά σταθερή θερμοκρασία για ευπαθή προϊόντα, με ομοιόμορφη κυκλοφορία αέρα. Οι φωτογραφίες του έργου και τα τεχνικά χαρακτηριστικά προστίθενται όταν η εγκατάσταση είναι έτοιμη για δημοσίευση.",
    featured: true,
  },
  {
    slug: "freezer-room",
    title: "Freezer Room",
    category: "Cold Rooms",
    filter: "Cold Rooms",
    image: "/media/freezer-room.jpg",
    summary: "Θάλαμος κατάψυξης για απαιτητικές συνθήκες χαμηλής θερμοκρασίας.",
    body: "Η κατάψυξη χρειάζεται ενισχυμένη θερμομόνωση, κατάλληλο εξοπλισμό και αξιόπιστη απόψυξη. Οι φωτογραφίες και τα στοιχεία του συγκεκριμένου έργου θα μπουν εδώ.",
    featured: true,
  },
  {
    slug: "supermarket",
    title: "Supermarket Installation",
    homeTitle: "Commercial Refrigeration",
    category: "Commercial Refrigeration",
    filter: "Commercial Refrigeration",
    image: "/media/commercial.jpg",
    summary: "Εμπορική ψύξη για υπεραγορά, με προστασία προϊόντος και προσοχή στην κατανάλωση.",
    body: "Ψυγεία προβολής, βιτρίνες και καταψύκτες σε χώρο που δουλεύει καθημερινά. Η φωτογραφία και η τεχνική περιγραφή του έργου θα προστεθούν.",
    featured: true,
  },
  {
    slug: "bakery",
    title: "Bakery Installation",
    category: "Commercial Refrigeration",
    filter: "Commercial Refrigeration",
    image: "/media/bakery.jpg",
    summary: "Ψύξη για αρτοποιείο ή ζαχαροπλαστείο, προσαρμοσμένη στο προϊόν και στο ωράριο.",
    body: "Η εγκατάσταση ακολουθεί τον τρόπο που το κατάστημα παράγει και πουλάει. Φωτογραφίες πριν, κατά τη διάρκεια και μετά θα προστεθούν όταν υπάρχουν.",
  },
  {
    slug: "air-conditioning",
    title: "Air Conditioning",
    category: "Mechanical Installations",
    filter: "Mechanical Installations",
    image: "/media/aircon.jpg",
    summary: "Κλιματισμός σχεδιασμένος για τον χώρο και την εποχή.",
    body: "Το σύστημα επιλέγεται για τις θερμικές απαιτήσεις και την αρχιτεκτονική του κτιρίου. Τα στοιχεία και οι φωτογραφίες του έργου θα δημοσιευτούν μαζί με την εγκατάσταση.",
  },
  {
    slug: "heating",
    title: "Heating Installation",
    category: "Mechanical Installations",
    filter: "Mechanical Installations",
    image: "/media/heating.jpg",
    summary: "Θέρμανση με έμφαση στην άνεση και στην κατανάλωση.",
    body: "Αντλία θερμότητας, ενδοδαπέδια ή θερμαντικά σώματα, ανάλογα με το κτίριο. Η τεκμηρίωση του έργου θα προστεθεί όταν οι φωτογραφίες είναι διαθέσιμες.",
  },
];

export const projectFilters = ["All", "Cold Rooms", "Commercial Refrigeration", "Mechanical Installations"];

export const clientGroups = [
  {
    id: "refrigeration",
    title: "Refrigeration Clients",
    clients: [
      { name: "Leonardo Cypria Bay", logo: "/clients/leonardo.svg" },
      { name: "Leonardo Plaza Cypria Maris", logo: "/clients/leonardo.svg" },
      { name: "NYX Hotels", logo: "/clients/nyx.svg", tone: "navy" },
      { name: "The GrandResort Limassol", logo: "/clients/grand.svg" },
      { name: "NALU Latchi", logo: "/clients/nalu.png", tone: "navy" },
      { name: "Ο Κήπος της Εδέμ", logo: "/clients/edem.png" },
      { name: "Zorbas Bakeries", logo: "/clients/zorbas.svg" },
      { name: "Protea Bakeries" },
      { name: "Cap St Georges", logo: "/clients/cap.png" },
      { name: "Ivi Mare", logo: "/clients/louis.svg", tone: "navy" },
      { name: "WellClub Resort", logo: "/clients/well.png" },
      { name: "Olympic Lagoon Resort", logo: "/clients/olympic.svg", tone: "navy" },
      { name: "Tasmaria Aparthotel", logo: "/clients/tasmaria.png", tone: "navy" },
    ],
  },
  {
    id: "mechanical",
    title: "Mechanical Installations Clients",
    clients: [
      { name: "K&L Hadjivasili", logo: "/clients/hadjivasili.png" },
      { name: "Domenica Group", logo: "/clients/domenica.png" },
      { name: "Chronis Properties", logo: "/clients/chronis.png" },
      { name: "Tziolis Group" },
    ],
    note: "Numerous individual building projects.",
    noteEl: "Πολλά μεμονωμένα κτιριακά έργα.",
  },
];

export const heroSlides = [
  {
    image: "/media/hero-install.jpg",
    kicker: "35 Years of Experience",
    title: "Built on Experience. Driven by Innovation.",
    sub: "Refrigeration & Mechanical Installations",
    text: "Σύγχρονες εγκαταστάσεις, σχεδιασμένες για να αποδίδουν και κατασκευασμένες για να διαρκούν.",
    to: "/refrigeration",
    cta: "Explore Our Services",
  },
  {
    image: "/media/cold-room.jpg",
    kicker: "Refrigeration",
    title: "Every Degree Matters.",
    sub: "Cold rooms and commercial refrigeration",
    text: "Σχεδιάζουμε και κατασκευάζουμε ψυκτικές εγκαταστάσεις για σταθερή θερμοκρασία και απρόσκοπτη λειτουργία.",
    to: "/refrigeration",
    cta: "Explore Refrigeration",
  },
  {
    image: "/media/commercial.jpg",
    kicker: "Commercial Refrigeration",
    title: "Preserving Quality. Supporting Your Business.",
    sub: "Supermarkets, bakeries, and retail",
    text: "Ψυγεία προβολής, βιτρίνες συντήρησης και καταψύκτες, με προσοχή στον χώρο και στην κατανάλωση.",
    to: "/refrigeration/commercial",
    cta: "Explore Commercial Refrigeration",
  },
  {
    image: "/media/aircon.jpg",
    kicker: "Mechanical Installations",
    title: "Engineering Comfort. Creating Efficiency.",
    sub: "Air conditioning and heating",
    text: "Ολοκληρωμένες μηχανολογικές εγκαταστάσεις για κατοικίες και επαγγελματικούς χώρους.",
    to: "/mechanical",
    cta: "Explore Mechanical Installations",
  },
  {
    image: "/media/company.jpg",
    kicker: "24/7",
    title: "Because Your Business Cannot Wait.",
    sub: "Service and maintenance",
    text: "Συνεχής τεχνική υποστήριξη, 365 ημέρες τον χρόνο.",
    to: "/service",
    cta: "Service & Maintenance",
  },
];

export const media = {
  hero: "/media/hero-install.jpg",
  company: "/media/company.jpg",
  build: "/media/panel-build.jpg",
  cold: "/media/cold-room.jpg",
  freezer: "/media/freezer-room.jpg",
  commercial: "/media/commercial.jpg",
  bakery: "/media/bakery.jpg",
  air: "/media/aircon.jpg",
  heating: "/media/heating.jpg",
};

export const contactServices = [
  "Cold Rooms",
  "Commercial Refrigeration",
  "Air Conditioning",
  "Heating",
  "Mechanical Installations",
  "Service & Maintenance",
  "Other",
];
