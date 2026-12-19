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
  {
    title: "Quality & Reliability",
    icon: "tick",
    text: "Ποιότητα και αξιοπιστία. Κάθε πάνελ, πόρτα και σύνδεση ελέγχεται πριν φύγουμε από τον χώρο.",
  },
  {
    title: "Trusted Relationships",
    icon: "handshake",
    text: "Σχέσεις εμπιστοσύνης. Μένουμε μετά την παράδοση, γιατί η εγκατάσταση δουλεύει κάθε μέρα, όχι μόνο την ημέρα που παραδίδεται.",
  },
  {
    title: "Energy Efficiency",
    icon: "leaf",
    energy: true,
    text: "Ενεργειακή αποδοτικότητα. Η κατανάλωση μπαίνει στη μελέτη από την αρχή, όχι ως διόρθωση μετά τον πρώτο λογαριασμό.",
  },
  {
    title: "Technical Skill",
    icon: "wrench",
    text: "Τεχνική κατάρτιση. Το προσωπικό μαθαίνει τον εξοπλισμό που εγκαθιστά, και το service το κάνουν οι ίδιοι άνθρωποι.",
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
    title: "Chilled Room",
    homeTitle: "Cold Room",
    category: "Cold Rooms",
    filter: "Cold Rooms",
    image: "/media/cold-room-doors.jpeg",
    images: [
      { src: "/media/cold-room-doors.jpeg", label: "Cold room doors" },
      { src: "/media/cold-room-door.jpeg", label: "Cold room door" },
      { src: "/media/cold-room-controller.jpeg", label: "Cold room controller" },
      { src: "/media/cold-room-door-narrow.jpeg", label: "Cold room door" },
    ],
    summary: "Θάλαμος συντήρησης, σχεδιασμένος γύρω από το προϊόν και την καθημερινή λειτουργία.",
    body: "Ο θάλαμος κρατά σταθερή θερμοκρασία για ευπαθή προϊόντα, με ομοιόμορφη κυκλοφορία αέρα.",
    featured: true,
  },
  {
    slug: "freezer-room",
    title: "Freezer Room",
    category: "Cold Rooms",
    filter: "Cold Rooms",
    image: "/media/cold-room-panels.jpeg",
    images: [
      { src: "/media/cold-room-panels.jpeg", label: "Cold room panels" },
    ],
    summary: "Θάλαμος κατάψυξης για απαιτητικές συνθήκες χαμηλής θερμοκρασίας.",
    body: "Η κατάψυξη χρειάζεται ενισχυμένη θερμομόνωση, κατάλληλο εξοπλισμό και αξιόπιστη απόψυξη.",
    featured: true,
  },
  {
    slug: "supermarket",
    title: "Supermarket Installation",
    homeTitle: "Commercial Refrigeration",
    category: "Commercial Refrigeration",
    filter: "Commercial Refrigeration",
    image: "/media/display-drinks.jpeg",
    images: [
      { src: "/media/display-drinks.jpeg", label: "Drinks display" },
      { src: "/media/display-butcher.jpeg", label: "Butcher display" },
      { src: "/media/display-aisle.jpeg", label: "Refrigerated aisle" },
      { src: "/media/display-cabinets.jpeg", label: "Display cabinets" },
      { src: "/media/display-ice-cream.jpeg", label: "Ice cream freezer" },
    ],
    summary: "Εμπορική ψύξη για υπεραγορά, με προστασία προϊόντος και προσοχή στην κατανάλωση.",
    body: "Ψυγεία προβολής, βιτρίνες και καταψύκτες σε χώρο που δουλεύει καθημερινά.",
    featured: true,
  },
  {
    slug: "bakery",
    title: "Bakery Installation",
    category: "Commercial Refrigeration",
    filter: "Commercial Refrigeration",
    image: "/media/display-cakes.jpeg",
    images: [
      { src: "/media/display-cakes.jpeg", label: "Cake display" },
    ],
    summary: "Ψύξη για αρτοποιείο ή ζαχαροπλαστείο, προσαρμοσμένη στο προϊόν και στο ωράριο.",
    body: "Η εγκατάσταση ακολουθεί τον τρόπο που το κατάστημα παράγει και πουλάει.",
  },
  {
    slug: "air-conditioning",
    title: "Air Conditioning",
    category: "Mechanical Installations",
    filter: "Mechanical Installations",
    image: "/media/condensers-wall.jpeg",
    images: [
      { src: "/media/condensers-wall.jpeg", label: "Outdoor condensers" },
      { src: "/media/rooftop-units.jpeg", label: "Rooftop units" },
      { src: "/media/ceiling-ducts.jpeg", label: "Ceiling ducts" },
      { src: "/media/split-indoor.jpg", label: "Wall-mounted split unit" },
      { src: "/media/cassette-ceiling.jpg", label: "Ceiling cassette" },
    ],
    summary: "Κλιματισμός σχεδιασμένος για τον χώρο και την εποχή.",
    body: "Το σύστημα επιλέγεται για τις θερμικές απαιτήσεις και την αρχιτεκτονική του κτιρίου.",
  },
  {
    slug: "heating",
    title: "Heating Installation",
    category: "Mechanical Installations",
    filter: "Mechanical Installations",
    image: "/media/underfloor-heating.jpeg",
    images: [
      { src: "/media/underfloor-heating.jpeg", label: "Underfloor heating" },
      { src: "/media/heat-pumps-wall.jpeg", label: "Heat pumps" },
      { src: "/media/heat-pumps-corner.jpeg", label: "Heat pumps" },
      { src: "/media/heat-pumps-roof.jpeg", label: "Rooftop heat pumps" },
      { src: "/media/heat-pump-sea.jpeg", label: "Heat pump by the sea" },
      { src: "/media/rooftop-heat-pump.jpeg", label: "Rooftop heat pump" },
      { src: "/media/radiator-modern.jpg", label: "Radiator" },
    ],
    summary: "Θέρμανση με έμφαση στην άνεση και στην κατανάλωση.",
    body: "Αντλία θερμότητας, ενδοδαπέδια ή θερμαντικά σώματα, ανάλογα με το κτίριο.",
  },
  {
    slug: "buildings",
    title: "Building projects",
    category: "Mechanical Installations",
    filter: "Mechanical Installations",
    image: "/media/townhouses-sea.jpeg",
    images: [
      { src: "/media/townhouses-sea.jpeg", label: "Townhouses by the sea" },
      { src: "/media/townhouses-pool.jpeg", label: "Townhouses and a pool" },
      { src: "/media/townhouses-street.jpeg", label: "Townhouses along a street" },
      { src: "/media/villa-sea.jpeg", label: "House by the sea" },
      { src: "/media/villas-hill.jpeg", label: "Houses on a hillside" },
      { src: "/media/villa-garden.jpeg", label: "House and garden" },
      { src: "/media/apartment-block.jpeg", label: "Apartment building" },
      { src: "/media/office-building.jpeg", label: "Office building" },
      { src: "/media/city-center.jpeg", label: "City center building" },
    ],
    summary: "Μεμονωμένα κτιριακά έργα, κατοικίες και επαγγελματικά κτίρια.",
    body: "Πολλά μεμονωμένα κτιριακά έργα. Η εγκατάσταση ακολουθεί το κτίριο, όχι έναν έτοιμο κατάλογο.",
  },
];

export const projectFilters = ["All", "Cold Rooms", "Commercial Refrigeration", "Mechanical Installations"];

export const galleries = [
  {
    id: "refrigeration",
    title: "Refrigeration",
    shots: [
      { src: "/media/cold-room-doors.jpeg", label: "Cold room doors" },
      { src: "/media/cold-room-controller.jpeg", label: "Cold room controller" },
      { src: "/media/cold-room-panels.jpeg", label: "Cold room panels" },
      { src: "/media/display-drinks.jpeg", label: "Drinks display" },
      { src: "/media/display-butcher.jpeg", label: "Butcher display" },
      { src: "/media/display-aisle.jpeg", label: "Refrigerated aisle" },
      { src: "/media/display-cabinets.jpeg", label: "Display cabinets" },
      { src: "/media/display-ice-cream.jpeg", label: "Ice cream freezer" },
      { src: "/media/display-cakes.jpeg", label: "Cake display" },
    ],
  },
  {
    id: "mechanical",
    title: "Mechanical Installations",
    shots: [
      { src: "/media/condensers-wall.jpeg", label: "Outdoor condensers" },
      { src: "/media/ceiling-ducts.jpeg", label: "Ceiling ducts" },
      { src: "/media/rooftop-units.jpeg", label: "Rooftop units" },
      { src: "/media/underfloor-heating.jpeg", label: "Underfloor heating" },
      { src: "/media/heat-pumps-wall.jpeg", label: "Heat pumps" },
      { src: "/media/heat-pumps-roof.jpeg", label: "Rooftop heat pumps" },
      { src: "/media/heat-pump-sea.jpeg", label: "Heat pump by the sea" },
      { src: "/media/rooftop-heat-pump.jpeg", label: "Rooftop heat pump" },
      { src: "/media/townhouses-sea.jpeg", label: "Townhouses by the sea" },
      { src: "/media/townhouses-pool.jpeg", label: "Townhouses and a pool" },
      { src: "/media/townhouses-street.jpeg", label: "Townhouses along a street" },
      { src: "/media/villa-sea.jpeg", label: "House by the sea" },
      { src: "/media/villas-hill.jpeg", label: "Houses on a hillside" },
      { src: "/media/villa-garden.jpeg", label: "House and garden" },
      { src: "/media/apartment-block.jpeg", label: "Apartment building" },
      { src: "/media/office-building.jpeg", label: "Office building" },
      { src: "/media/city-center.jpeg", label: "City center building" },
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
    text: "Σύγχρονες εγκαταστάσεις, σχεδιασμένες για να αποδίδουν και κατασκευασμένες για να διαρκούν.",
    to: "/refrigeration",
    cta: "Explore Our Services",
  },
  {
    image: "/media/cold-room-doors.jpeg",
    kicker: "Refrigeration",
    title: "Every Degree Matters.",
    sub: "Cold rooms and commercial refrigeration",
    text: "Σχεδιάζουμε και κατασκευάζουμε ψυκτικές εγκαταστάσεις για σταθερή θερμοκρασία και απρόσκοπτη λειτουργία.",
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
  "Cold Rooms",
  "Commercial Refrigeration",
  "Air Conditioning",
  "Heating",
  "Mechanical Installations",
  "Service & Maintenance",
  "Other",
];
