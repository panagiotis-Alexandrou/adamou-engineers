export const brand = {
  name: "Adamou Engineers",
  line: "Refrigeration & Mechanical Installations",
};

export const contact = {
  phone: "+357 99 655047",
  email: "info@adamouengineers.com",
  facebook: "https://www.facebook.com/profile.php?id=100069661882281",
  address: "Οδός Πάτμου 10, 8021 Paphos, Cyprus",
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Οδός Πάτμου 10, 8021 Paphos, Cyprus")}`,
};

export function publishedContact(settings = {}) {
  const phone = String(settings.phone || "").trim();
  const email = String(settings.email || "").trim();
  const facebook = String(settings.facebook || "").trim();
  const address = String(settings.address || "").trim();
  const mapUrl = String(settings.mapUrl || "").trim();
  return {
    phone: phone || contact.phone,
    email: email || contact.email,
    facebook: facebook || contact.facebook,
    address: address && address !== "Κύπρος" ? address : contact.address,
    mapUrl: mapUrl || contact.mapUrl,
  };
}

export const story = [
  "Η Adamou Engineers δραστηριοποιείται στην Κύπρο εδώ και 35 χρόνια. Η δουλειά μας μοιράζεται ανάμεσα σε επαγγελματική ψύξη και σε μηχανολογικές εγκαταστάσεις: θάλαμοι, βιτρίνες, κλιματισμός, θέρμανση και τα δίκτυα που τα κρατούν.",
  "Δεν προσαρμόζουμε την επιχείρηση σε έναν έτοιμο κατάλογο. Μετράμε τον χώρο, το προϊόν και το ωράριο, και η εγκατάσταση ακολουθεί. Όποιος ορίζει τη δουλειά είναι στον χώρο την ημέρα της παράδοσης.",
  "Η κατάρτιση του προσωπικού και η εφαρμογή της τεχνολογίας έχουν τον ίδιο σκοπό: λιγότερη κατανάλωση, λιγότερες στάσεις, και μια εγκατάσταση που αντέχει. Ταυτόχρονα η σχέση μας με τον πελάτη είναι βασισμένη στην εμπιστοσύνη, την εξυπηρέτηση και παραμένει μετά την ολοκλήρωση του έργου.",
];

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
  { to: "/contact", label: "Contact" },
];

export const reasons = [
  { value: "35 Years", label: "Εμπειρίας και τεχνογνωσίας" },
  { value: "24/7", label: "Τεχνική υποστήριξη ψύξης", to: "/service" },
  { value: "Qualified Personnel", label: "Πλήρως καταρτισμένο προσωπικό" },
  { value: "Energy Efficiency", label: "Σεβασμός στην ενέργεια και στο περιβάλλον", energy: true },
];

export const industries = ["Υπεραγορές", "Ξενοδοχεία", "Αρτοποιεία", "Κρεοπωλεία", "Βιομηχανία τροφίμων", "Αποθήκευση τροφίμων"];

export const values = [
  {
    title: "Ποιότητα και αξιοπιστία",
    icon: "tick",
    text: "Κάθε πάνελ, πόρτα και σύνδεση ελέγχεται πριν φύγουμε από τον χώρο.",
  },
  {
    title: "Σχέσεις εμπιστοσύνης",
    icon: "handshake",
    text: "Μένουμε μετά την παράδοση, γιατί η εγκατάσταση δουλεύει κάθε μέρα, όχι μόνο την ημέρα που παραδίδεται.",
  },
  {
    title: "Ενεργειακή αποδοτικότητα",
    icon: "leaf",
    energy: true,
    text: "Η κατανάλωση μπαίνει στην εγκατάσταση από την αρχή, όχι ως διόρθωση μετά τον πρώτο λογαριασμό.",
  },
  {
    title: "Τεχνική κατάρτιση",
    icon: "wrench",
    text: "Το προσωπικό μαθαίνει τον εξοπλισμό που εγκαθιστά, και το service το κάνουν οι ίδιοι άνθρωποι.",
  },
];

export const coldSteps = [
  { n: "01", title: "Insulated Panels", text: "Τοποθέτηση θερμομονωτικών πάνελ περιμετρικά." },
  { n: "02", title: "Anti-slip Floor", text: "Τοποθέτηση ειδικών αντιολισθητικών δαπέδων." },
  { n: "03", title: "Cold Room Door", text: "Τοποθέτηση ψυκτικής πόρτας, ανοιγόμενης ή συρόμενης." },
  { n: "04", title: "Evaporator", text: "Τοποθέτηση εξατμιστή. Εσωτερική ψυκτική μονάδα." },
  { n: "05", title: "Condensing Unit", text: "Τοποθέτηση συμπυκνωτικής μονάδας. Εξωτερική ψυκτική μονάδα." },
  { n: "06", title: "Refrigerant Piping", text: "Ψυκτικές σωληνώσεις." },
  { n: "07", title: "Electrical", text: "Ηλεκτρολογικές εγκαταστάσεις, αισθητήρες παρακολούθησης θερμοκρασίας, φωτισμός κλπ." },
  { n: "08", title: "Storage Shelves", text: "Τοποθέτηση ειδικών αποθηκευτικών ραφιών, εάν χρειάζεται." },
  { n: "09", title: "Testing & Start-up", text: "Έλεγχος και εκκίνηση." },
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
    title: "Θάλαμος συντήρησης",
    homeTitle: "Ψυκτικός θάλαμος",
    category: "Ψυκτικοί θάλαμοι",
    filter: "Ψυκτικοί θάλαμοι",
    image: "/media/cold-room-doors.jpeg",
    images: [
      { src: "/media/cold-room-doors.jpeg", label: "Πόρτες ψυκτικού θαλάμου" },
      { src: "/media/cold-room-door.jpeg", label: "Πόρτα ψυκτικού θαλάμου" },
      { src: "/media/cold-room-controller.jpeg", label: "Πίνακας ψυκτικού θαλάμου" },
      { src: "/media/cold-room-door-narrow.jpeg", label: "Πόρτα ψυκτικού θαλάμου" },
    ],
    summary: "Θάλαμος συντήρησης, στημένος για το προϊόν και την καθημερινή λειτουργία.",
    body: "Ο θάλαμος κρατά σταθερή θερμοκρασία για ευπαθή προϊόντα, με ομοιόμορφη κυκλοφορία αέρα.",
    featured: true,
  },
  {
    slug: "freezer-room",
    title: "Θάλαμος κατάψυξης",
    category: "Ψυκτικοί θάλαμοι",
    filter: "Ψυκτικοί θάλαμοι",
    image: "/media/cold-room-panels.jpeg",
    images: [
      { src: "/media/cold-room-panels.jpeg", label: "Πάνελ ψυκτικού θαλάμου" },
    ],
    summary: "Θάλαμος κατάψυξης για απαιτητικές συνθήκες χαμηλής θερμοκρασίας.",
    body: "Η κατάψυξη χρειάζεται ενισχυμένη θερμομόνωση, κατάλληλο εξοπλισμό και αξιόπιστη απόψυξη.",
    featured: true,
  },
  {
    slug: "supermarket",
    title: "Εγκατάσταση υπεραγοράς",
    homeTitle: "Εμπορική ψύξη",
    category: "Εμπορική ψύξη",
    filter: "Εμπορική ψύξη",
    image: "/media/display-drinks.jpeg",
    images: [
      { src: "/media/display-drinks.jpeg", label: "Βιτρίνα ποτών" },
      { src: "/media/display-butcher.jpeg", label: "Βιτρίνα κρεοπωλείου" },
      { src: "/media/display-aisle.jpeg", label: "Ψυγμένος διάδρομος" },
      { src: "/media/display-cabinets.jpeg", label: "Ψυγεία προβολής" },
      { src: "/media/display-ice-cream.jpeg", label: "Καταψύκτης παγωτού" },
    ],
    summary: "Εμπορική ψύξη για υπεραγορά, με προστασία προϊόντος και προσοχή στην κατανάλωση.",
    body: "Ψυγεία προβολής, βιτρίνες και καταψύκτες σε χώρο που δουλεύει καθημερινά.",
    featured: true,
  },
  {
    slug: "bakery",
    title: "Εγκατάσταση αρτοποιείου",
    category: "Εμπορική ψύξη",
    filter: "Εμπορική ψύξη",
    image: "/media/display-cakes.jpeg",
    images: [
      { src: "/media/display-cakes.jpeg", label: "Βιτρίνα ζαχαροπλαστείου" },
    ],
    summary: "Ψύξη για αρτοποιείο ή ζαχαροπλαστείο, προσαρμοσμένη στο προϊόν και στο ωράριο.",
    body: "Η εγκατάσταση ακολουθεί τον τρόπο που το κατάστημα παράγει και πουλάει.",
  },
  {
    slug: "air-conditioning",
    title: "Κλιματισμός",
    category: "Μηχανολογικές εγκαταστάσεις",
    filter: "Μηχανολογικές εγκαταστάσεις",
    image: "/media/condensers-wall.jpeg",
    images: [
      { src: "/media/condensers-wall.jpeg", label: "Εξωτερικές μονάδες" },
      { src: "/media/rooftop-units.jpeg", label: "Μονάδες οροφής" },
      { src: "/media/ceiling-ducts.jpeg", label: "Αεραγωγοί οροφής" },
      { src: "/media/split-indoor.jpg", label: "Επιτοίχια μονάδα split" },
      { src: "/media/cassette-ceiling.jpg", label: "Μονάδα οροφής τύπου κασέτας" },
    ],
    summary: "Κλιματισμός για τον χώρο και την εποχή.",
    body: "Το σύστημα επιλέγεται για τις θερμικές απαιτήσεις και την αρχιτεκτονική του κτιρίου.",
  },
  {
    slug: "heating",
    title: "Εγκατάσταση θέρμανσης",
    category: "Μηχανολογικές εγκαταστάσεις",
    filter: "Μηχανολογικές εγκαταστάσεις",
    image: "/media/underfloor-heating.jpeg",
    images: [
      { src: "/media/underfloor-heating.jpeg", label: "Ενδοδαπέδια θέρμανση" },
      { src: "/media/heat-pumps-wall.jpeg", label: "Αντλίες θερμότητας" },
      { src: "/media/heat-pumps-corner.jpeg", label: "Αντλίες θερμότητας" },
      { src: "/media/heat-pumps-roof.jpeg", label: "Αντλίες θερμότητας σε ταράτσα" },
      { src: "/media/heat-pump-sea.jpeg", label: "Αντλία θερμότητας δίπλα στη θάλασσα" },
      { src: "/media/rooftop-heat-pump.jpeg", label: "Αντλία θερμότητας σε ταράτσα" },
      { src: "/media/radiator-modern.jpg", label: "Θερμαντικό σώμα" },
    ],
    summary: "Θέρμανση με έμφαση στην άνεση και στην κατανάλωση.",
    body: "Αντλία θερμότητας, ενδοδαπέδια ή θερμαντικά σώματα, ανάλογα με το κτίριο.",
  },
  {
    slug: "buildings",
    title: "Κτιριακά έργα",
    category: "Μηχανολογικές εγκαταστάσεις",
    filter: "Μηχανολογικές εγκαταστάσεις",
    image: "/media/townhouses-sea.jpeg",
    images: [
      { src: "/media/townhouses-sea.jpeg", label: "Μεζονέτες δίπλα στη θάλασσα" },
      { src: "/media/townhouses-pool.jpeg", label: "Μεζονέτες με πισίνα" },
      { src: "/media/townhouses-street.jpeg", label: "Μεζονέτες στον δρόμο" },
      { src: "/media/villa-sea.jpeg", label: "Κατοικία δίπλα στη θάλασσα" },
      { src: "/media/villas-hill.jpeg", label: "Κατοικίες σε πλαγιά" },
      { src: "/media/villa-garden.jpeg", label: "Κατοικία με κήπο" },
      { src: "/media/apartment-block.jpeg", label: "Πολυκατοικία" },
      { src: "/media/office-building.jpeg", label: "Κτίριο γραφείων" },
      { src: "/media/city-center.jpeg", label: "Κτίριο στο κέντρο" },
    ],
    summary: "Μεμονωμένα κτιριακά έργα, κατοικίες και επαγγελματικά κτίρια.",
    body: "Πολλά μεμονωμένα κτιριακά έργα. Η εγκατάσταση ακολουθεί το κτίριο, όχι έναν έτοιμο κατάλογο.",
  },
];

export const projectFilters = [
  { id: "all", label: "Όλα" },
  { id: "cold", label: "Ψυκτικοί θάλαμοι", keys: ["Ψυκτικοί θάλαμοι", "Cold Rooms"] },
  { id: "commercial", label: "Εμπορική ψύξη", keys: ["Εμπορική ψύξη", "Commercial Refrigeration"] },
  { id: "mechanical", label: "Μηχανολογικές εγκαταστάσεις", keys: ["Μηχανολογικές εγκαταστάσεις", "Mechanical Installations"] },
];

export function matchesFilter(filterId, value) {
  if (filterId === "all") return true;
  const group = projectFilters.find((item) => item.id === filterId);
  return Boolean(group?.keys?.includes(value));
}

export const galleries = [
  {
    id: "refrigeration",
    title: "Ψύξη",
    shots: [
      { src: "/media/cold-room-doors.jpeg", label: "Πόρτες ψυκτικού θαλάμου" },
      { src: "/media/cold-room-controller.jpeg", label: "Πίνακας ψυκτικού θαλάμου" },
      { src: "/media/cold-room-panels.jpeg", label: "Πάνελ ψυκτικού θαλάμου" },
      { src: "/media/display-drinks.jpeg", label: "Βιτρίνα ποτών" },
      { src: "/media/display-butcher.jpeg", label: "Βιτρίνα κρεοπωλείου" },
      { src: "/media/display-aisle.jpeg", label: "Ψυγμένος διάδρομος" },
      { src: "/media/display-cabinets.jpeg", label: "Ψυγεία προβολής" },
      { src: "/media/display-ice-cream.jpeg", label: "Καταψύκτης παγωτού" },
      { src: "/media/display-cakes.jpeg", label: "Βιτρίνα ζαχαροπλαστείου" },
    ],
  },
  {
    id: "mechanical",
    title: "Μηχανολογικές εγκαταστάσεις",
    shots: [
      { src: "/media/condensers-wall.jpeg", label: "Εξωτερικές μονάδες" },
      { src: "/media/ceiling-ducts.jpeg", label: "Αεραγωγοί οροφής" },
      { src: "/media/rooftop-units.jpeg", label: "Μονάδες οροφής" },
      { src: "/media/underfloor-heating.jpeg", label: "Ενδοδαπέδια θέρμανση" },
      { src: "/media/heat-pumps-wall.jpeg", label: "Αντλίες θερμότητας" },
      { src: "/media/heat-pumps-roof.jpeg", label: "Αντλίες θερμότητας σε ταράτσα" },
      { src: "/media/heat-pump-sea.jpeg", label: "Αντλία θερμότητας δίπλα στη θάλασσα" },
      { src: "/media/rooftop-heat-pump.jpeg", label: "Αντλία θερμότητας σε ταράτσα" },
      { src: "/media/townhouses-sea.jpeg", label: "Μεζονέτες δίπλα στη θάλασσα" },
      { src: "/media/townhouses-pool.jpeg", label: "Μεζονέτες με πισίνα" },
      { src: "/media/townhouses-street.jpeg", label: "Μεζονέτες στον δρόμο" },
      { src: "/media/villa-sea.jpeg", label: "Κατοικία δίπλα στη θάλασσα" },
      { src: "/media/villas-hill.jpeg", label: "Κατοικίες σε πλαγιά" },
      { src: "/media/villa-garden.jpeg", label: "Κατοικία με κήπο" },
      { src: "/media/apartment-block.jpeg", label: "Πολυκατοικία" },
      { src: "/media/office-building.jpeg", label: "Κτίριο γραφείων" },
      { src: "/media/city-center.jpeg", label: "Κτίριο στο κέντρο" },
    ],
    note: "Numerous individual building projects.",
    noteEl: "Πολλά μεμονωμένα κτιριακά έργα.",
  },
];

export const heroSlides = [
  {
    image: "/media/rooftop-units.jpeg",
    kicker: "35 Years of Experience",
    title: "Built on Experience. Driven by Innovation.",
    sub: "Refrigeration & Mechanical Installations",
    text: "Σύγχρονες εγκαταστάσεις, κατασκευασμένες για να αποδίδουν και για να διαρκούν.",
    to: "/refrigeration",
    cta: "Explore Our Services",
  },
  {
    image: "/media/cold-room-doors.jpeg",
    kicker: "Refrigeration",
    title: "Every Degree Matters.",
    sub: "Cold rooms and commercial refrigeration",
    text: "Κατασκευάζουμε ψυκτικές εγκαταστάσεις για σταθερή θερμοκρασία και απρόσκοπτη λειτουργία.",
    to: "/refrigeration",
    cta: "Explore Refrigeration",
  },
  {
    image: "/media/display-drinks.jpeg",
    kicker: "Commercial Refrigeration",
    title: "Preserving Quality. Supporting Your Business.",
    sub: "Supermarkets, bakeries, and retail",
    text: "Ψυγεία προβολής, βιτρίνες συντήρησης και καταψύκτες, με προσοχή στον χώρο και στην κατανάλωση.",
    to: "/refrigeration/commercial",
    cta: "Explore Commercial Refrigeration",
  },
  {
    image: "/media/underfloor-heating.jpeg",
    kicker: "Mechanical Installations",
    title: "Engineering Comfort. Creating Efficiency.",
    sub: "Air conditioning and heating",
    text: "Ολοκληρωμένες μηχανολογικές εγκαταστάσεις για κατοικίες και επαγγελματικούς χώρους.",
    to: "/mechanical",
    cta: "Explore Mechanical Installations",
  },
  {
    image: "/media/ceiling-ducts.jpeg",
    kicker: "24/7",
    title: "Because Your Business Cannot Wait.",
    sub: "Service and maintenance",
    text: "Συνεχής τεχνική υποστήριξη, 365 ημέρες τον χρόνο.",
    to: "/service",
    cta: "Service & Maintenance",
  },
];

export const media = {
  hero: "/media/rooftop-units.jpeg",
  company: "/media/ceiling-ducts.jpeg",
  build: "/media/cold-room-panels.jpeg",
  cold: "/media/cold-room-doors.jpeg",
  freezer: "/media/cold-room-panels.jpeg",
  commercial: "/media/display-drinks.jpeg",
  bakery: "/media/display-cakes.jpeg",
  air: "/media/condensers-wall.jpeg",
  ducts: "/media/ceiling-ducts.jpeg",
  heating: "/media/underfloor-heating.jpeg",
  heatPumps: "/media/heat-pumps-wall.jpeg",
};

export const contactServices = [
  "Ψυκτικοί θάλαμοι",
  "Εμπορική ψύξη",
  "Κλιματισμός",
  "Θέρμανση",
  "Μηχανολογικές εγκαταστάσεις",
  "Service και συντήρηση",
  "Άλλο",
];
