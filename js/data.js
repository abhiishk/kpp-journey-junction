/* =========================================================================
   KPP JOURNEY JUNCTION — Site content
   -------------------------------------------------------------------------
   SINGLE SOURCE OF TRUTH for everything that changes over time:
   brand, journeys, prices, dates, day-by-day itineraries, testimonials.

   >> To update today: edit values below and refresh. <<
   >> Later: the FastAPI admin panel serves this exact JSON shape at
      /api/content (incl. logo & Maharaj photo uploads); scripts fetch it. <<
   Dates are ISO (YYYY-MM-DD) so they sort and reformat correctly.
   ========================================================================= */

window.SITE = {

  brand: {
    name: "KPP Journey Junction",
    deva: "",
    tagline: "Faith • Family • Horizons",
    phone: "+91 141 4000 108",
    whatsapp: "+91 98290 00108",
    email: "namaste@kppjourneyjunction.com",
    address: "Jaipur, Rajasthan, India",
    established: "2016"
  },

  stats: [
    { num: "22",     suffix: "+", label: "Years of Seva" },
    { num: "12,400", suffix: "+", label: "Pilgrims Guided" },
    { num: "48",     suffix: "",  label: "Sacred Sites" },
    { num: "4.9",    suffix: "/5", label: "Traveller Rating" }
  ],

  /* Featured sacred journeys. `accent`/`accent2` colour the arch artwork. */
  journeys: [
    {
      id: "char-dham",
      title: "Char Dham Yatra",
      subtitle: "Yamunotri · Gangotri · Kedarnath · Badrinath",
      region: "Uttarakhand Himalaya",
      desc: "The four abodes of the Himalayas, with heli-assist options, oxygen support and hand-picked riverside retreats.",
      overview: "The Char Dham — Yamunotri, Gangotri, Kedarnath and Badrinath — is the most revered pilgrimage in the Himalayas. Over eleven unhurried days we carry you from the Ganga aarti at Haridwar to the snow-wrapped shrine of Badrinath, with comfortable stays, gentle pacing, oxygen support and optional helicopter darshan so devotees of every age can complete the parikrama in peace.",
      days: 11, nights: 10,
      priceFrom: 145000,
      nextDate: "2026-05-12",
      badge: "Flagship",
      accent: "#2E4A6B", accent2: "#0E1830",
      highlights: [
        "Evening Ganga aarti at Har Ki Pauri from a reserved ghat",
        "All four dhams with unhurried, altitude-aware pacing",
        "Optional Kedarnath & Badrinath helicopter darshan",
        "Oxygen support and a travelling medical kit",
        "Riverside heritage stays through the Garhwal valleys"
      ],
      inclusions: [
        "10 nights hand-picked hotels & riverside retreats",
        "Daily sattvic breakfast and dinner",
        "AC vehicle for all transfers and sightseeing",
        "Experienced tour manager and temple-affiliated pandit",
        "Darshan assistance and aarti coordination",
        "Oxygen cylinders and first-aid support"
      ],
      exclusions: [
        "Airfare/train to Dehradun and back",
        "Helicopter, pony and palki charges (optional)",
        "Lunches and personal expenses",
        "Travel insurance",
        "Anything not mentioned under inclusions"
      ],
      itinerary: [
        { day: 1,  title: "Arrive Haridwar — Har Ki Pauri", desc: "Arrive in the holy city and settle into your riverside stay; evening Ganga aarti from a reserved ghat.", tags: ["Ganga Aarti", "Heritage Stay"] },
        { day: 2,  title: "Haridwar → Barkot", desc: "Drive through Mussoorie's pine ridges to Barkot, the gateway to Yamunotri.", tags: ["Scenic Drive"] },
        { day: 3,  title: "Yamunotri Darshan", desc: "Trek or pony to the source shrine of the Yamuna; cook rice at Surya Kund as prasad.", tags: ["First Dham", "Surya Kund"] },
        { day: 4,  title: "Barkot → Uttarkashi", desc: "Journey along the Bhagirathi to Uttarkashi; evening at the ancient Vishwanath temple.", tags: ["Bhagirathi"] },
        { day: 5,  title: "Gangotri Darshan", desc: "Ascend to Gangotri, source of the Ganga, for abhishekam and riverside meditation.", tags: ["Second Dham", "Abhishekam"] },
        { day: 6,  title: "Uttarkashi → Guptkashi", desc: "A gentle mountain drive to Guptkashi; rest and acclimatise before Kedarnath.", tags: ["Rest Day"] },
        { day: 7,  title: "Kedarnath Darshan", desc: "Trek or fly by helicopter to Kedarnath; evening aarti before the Jyotirlinga.", tags: ["Third Dham", "Heli option"] },
        { day: 8,  title: "Kedarnath → Pipalkoti", desc: "Return to the valley and drive onward to Pipalkoti for the night.", tags: ["Descent"] },
        { day: 9,  title: "Badrinath Darshan", desc: "Darshan at Badrinath, bathe at Tapt Kund, and visit Mana, India's last village.", tags: ["Fourth Dham", "Mana Village"] },
        { day: 10, title: "Badrinath → Rudraprayag", desc: "Drive down past the sacred confluences (prayags) of the Alaknanda.", tags: ["Panch Prayag"] },
        { day: 11, title: "Rishikesh & Departure", desc: "Continue to Rishikesh for a final darshan, then transfer for your onward journey.", tags: ["Departure"] }
      ]
    },
    {
      id: "kashi-ayodhya",
      title: "Kashi · Ayodhya · Prayag",
      subtitle: "The spiritual heart of the Ganges",
      region: "Uttar Pradesh",
      desc: "Ganga aarti at Dashashwamedh, a private sunrise boat darshan, and the reborn splendour of Shri Ram Janmabhoomi.",
      overview: "Trace the spiritual spine of the Ganges across six days — from the timeless ghats of Kashi to the reborn glory of Ayodhya and the sacred confluence at Prayagraj. Expect a private sunrise boat darshan, the grand evening aarti, and a learned guide to open the meaning behind every ritual.",
      days: 6, nights: 5,
      priceFrom: 62000,
      nextDate: "2026-09-03",
      badge: "Bestseller",
      accent: "#7A2E33", accent2: "#360C17",
      highlights: [
        "Grand Ganga aarti at Dashashwamedh Ghat",
        "Private sunrise boat darshan on the Ganga",
        "Kashi Vishwanath Dham darshan",
        "Shri Ram Janmabhoomi at Ayodhya",
        "Triveni Sangam snan at Prayagraj"
      ],
      inclusions: [
        "5 nights premium riverfront hotels",
        "Daily sattvic breakfast and dinner",
        "AC vehicle and private boat rides",
        "Learned guide and pandit for darshan & rituals",
        "All transfers and darshan assistance"
      ],
      exclusions: [
        "Airfare/train to Varanasi and from Prayagraj",
        "Lunches and personal expenses",
        "VIP darshan donations (optional)",
        "Travel insurance",
        "Anything not mentioned under inclusions"
      ],
      itinerary: [
        { day: 1, title: "Arrive Varanasi", desc: "Settle in and witness the grand evening Ganga aarti at Dashashwamedh Ghat.", tags: ["Ganga Aarti"] },
        { day: 2, title: "Sunrise Boat & Kashi Vishwanath", desc: "A private dawn boat ride along the ghats, then darshan at Kashi Vishwanath Dham and Sarnath.", tags: ["Sunrise Boat", "Jyotirlinga"] },
        { day: 3, title: "Varanasi → Ayodhya", desc: "Drive to Ayodhya; evening Saryu aarti at Ram Ki Paidi.", tags: ["Saryu Aarti"] },
        { day: 4, title: "Shri Ram Janmabhoomi", desc: "Darshan at the Ram Mandir, Hanumangarhi and Kanak Bhawan.", tags: ["Ram Mandir"] },
        { day: 5, title: "Ayodhya → Prayagraj", desc: "Transfer to Prayagraj; boat to Triveni Sangam for a sacred snan.", tags: ["Triveni Sangam"] },
        { day: 6, title: "Prayagraj & Departure", desc: "Morning darshan at Hanuman Mandir and Akshayavat, then transfer for departure.", tags: ["Departure"] }
      ]
    },
    {
      id: "rajasthan-circuit",
      title: "Rajasthan Devotional Circuit",
      subtitle: "Khatu Shyam · Salasar Balaji · Jaipur temples",
      region: "The Land of Kings",
      desc: "Our home circuit — the darbar of Khatu Shyam, Salasar Balaji, Govind Dev Ji and the Birla temple, in royal comfort.",
      overview: "Our home circuit, crafted over two decades. In four gentle days we bring you before Khatu Shyam Ji and Salasar Balaji, and through the beloved temples of the Pink City — Govind Dev Ji, Moti Dungri and Birla Mandir — all in royal comfort with priority darshan.",
      days: 4, nights: 3,
      priceFrom: 38000,
      nextDate: "2026-09-20",
      badge: "Weekend",
      accent: "#9C5B2E", accent2: "#5A1626",
      highlights: [
        "Priority darshan at Khatu Shyam Ji",
        "Salasar Balaji darbar",
        "Govind Dev Ji aarti in Jaipur",
        "Moti Dungri Ganesh & Birla Mandir",
        "Heritage-hotel stay in Jaipur"
      ],
      inclusions: [
        "3 nights heritage-style hotel in Jaipur",
        "Daily breakfast and dinner",
        "AC vehicle for the full circuit",
        "Local guide and darshan assistance",
        "All transfers"
      ],
      exclusions: [
        "Travel to and from Jaipur",
        "Lunches and personal expenses",
        "Special darshan donations (optional)",
        "Travel insurance",
        "Anything not mentioned under inclusions"
      ],
      itinerary: [
        { day: 1, title: "Arrive Jaipur", desc: "Evening darshan at Govind Dev Ji and the marble Birla Mandir.", tags: ["Govind Dev Ji"] },
        { day: 2, title: "Khatu Shyam Ji", desc: "Drive to Khatu for priority darshan of the Hari of the Kaliyug; evening return.", tags: ["Priority Darshan"] },
        { day: 3, title: "Salasar Balaji", desc: "Darshan at Salasar Balaji and Rani Sati Dadi at Jhunjhunu, back to Jaipur.", tags: ["Salasar Balaji"] },
        { day: 4, title: "Jaipur & Departure", desc: "Morning at Moti Dungri Ganesh and Galtaji, then transfer for departure.", tags: ["Departure"] }
      ]
    },
    {
      id: "dwarka-somnath",
      title: "Dwarka · Somnath · Nageshwar",
      subtitle: "Jyotirlinga & the Krishna trail",
      region: "Saurashtra, Gujarat",
      desc: "Two of the twelve Jyotirlingas and Lord Krishna's fabled kingdom, along the shimmering Arabian Sea coast.",
      overview: "Follow Lord Krishna's coastal kingdom across Saurashtra — from the golden spire of Dwarkadhish to the eternal Somnath, first among the Jyotirlingas. Seven days weave together two Jyotirlingas, Bet Dwarka, Sudama's Porbandar and sea-lit evening aartis.",
      days: 7, nights: 6,
      priceFrom: 78000,
      nextDate: "2026-10-15",
      badge: "",
      accent: "#3E6B5A", accent2: "#122A24",
      highlights: [
        "Dwarkadhish temple darshan & aarti",
        "Nageshwar Jyotirlinga",
        "Bet Dwarka by boat",
        "Somnath Jyotirlinga & light show",
        "Sudama's Porbandar"
      ],
      inclusions: [
        "6 nights comfortable hotels",
        "Daily sattvic breakfast and dinner",
        "AC vehicle and Bet Dwarka boat",
        "Guide and darshan assistance",
        "All transfers"
      ],
      exclusions: [
        "Airfare/train to Jamnagar and from Somnath",
        "Lunches and personal expenses",
        "Gir safari (optional)",
        "Travel insurance",
        "Anything not mentioned under inclusions"
      ],
      itinerary: [
        { day: 1, title: "Arrive → Dwarka", desc: "Arrive at Jamnagar and drive to Dwarka; evening at the seafront.", tags: ["Arrival"] },
        { day: 2, title: "Dwarkadhish Darshan", desc: "Morning darshan at Dwarkadhish and Rukmini Devi temple; evening aarti.", tags: ["Dwarkadhish"] },
        { day: 3, title: "Bet Dwarka & Nageshwar", desc: "Boat to Bet Dwarka, then darshan at the Nageshwar Jyotirlinga; Gopi Talav.", tags: ["Jyotirlinga", "Boat"] },
        { day: 4, title: "Dwarka → Porbandar → Somnath", desc: "Visit Sudama Mandir and Kirti Mandir en route to Somnath.", tags: ["Sudama"] },
        { day: 5, title: "Somnath Jyotirlinga", desc: "Darshan at the first Jyotirlinga; evening sound-and-light show.", tags: ["Somnath"] },
        { day: 6, title: "Bhalka Tirth & Triveni", desc: "Bhalka Tirth and Triveni Sangam; leisure by the Arabian Sea.", tags: ["Bhalka Tirth"] },
        { day: 7, title: "Departure", desc: "Morning at leisure, then transfer for your onward journey.", tags: ["Departure"] }
      ]
    },
    {
      id: "vaishno-devi",
      title: "Vaishno Devi & Amritsar",
      subtitle: "Mata's darbar & the Golden Temple",
      region: "J&K · Punjab",
      desc: "The climb to Bhawan with battery-car and helicopter options, closing with seva and langar at Sri Harmandir Sahib.",
      overview: "Answer Mata's call at the cave shrine of Vaishno Devi, then find stillness in the golden reflection of Sri Harmandir Sahib. Five days with battery-car and helicopter options for the climb, and seva and langar at Amritsar.",
      days: 5, nights: 4,
      priceFrom: 56000,
      nextDate: "2026-11-08",
      badge: "",
      accent: "#5A3E7A", accent2: "#2A1840",
      highlights: [
        "Vaishno Devi Bhawan darshan",
        "Battery-car / helicopter climb options",
        "Bhairavnath temple",
        "Golden Temple darshan & langar seva",
        "Wagah border retreat ceremony"
      ],
      inclusions: [
        "4 nights hotels at Katra & Amritsar",
        "Daily breakfast and dinner",
        "AC vehicle and all transfers",
        "Darshan assistance and guide",
        "Wagah border visit"
      ],
      exclusions: [
        "Airfare/train to Jammu and from Amritsar",
        "Helicopter / pony / palki (optional)",
        "Lunches and personal expenses",
        "Travel insurance",
        "Anything not mentioned under inclusions"
      ],
      itinerary: [
        { day: 1, title: "Arrive Katra", desc: "Arrive at the base town of Katra and rest for the ascent.", tags: ["Arrival"] },
        { day: 2, title: "Vaishno Devi Darshan", desc: "Ascend to Bhawan by trek, battery-car or helicopter; darshan and Bhairavnath.", tags: ["Mata Darshan", "Heli option"] },
        { day: 3, title: "Katra → Amritsar", desc: "Drive to Amritsar; evening darshan at the illuminated Golden Temple.", tags: ["Golden Temple"] },
        { day: 4, title: "Harmandir Sahib & Wagah", desc: "Morning seva and langar, Jallianwala Bagh, and the Wagah border ceremony.", tags: ["Langar Seva", "Wagah"] },
        { day: 5, title: "Departure", desc: "Morning at leisure, then transfer for your onward journey.", tags: ["Departure"] }
      ]
    },
    {
      id: "south-trail",
      title: "South Temple Trail",
      subtitle: "Tirupati · Madurai · Rameshwaram",
      region: "Tamil Nadu & Andhra",
      desc: "Special-entry darshan at Tirumala, the towering gopurams of Meenakshi, and the sacred sands of Dhanushkodi.",
      overview: "A nine-day pilgrimage through the temple heartland of the south — special-entry darshan at Tirumala, the soaring gopurams of Meenakshi, the sacred island of Rameshwaram, and the meeting of three seas at Kanyakumari.",
      days: 9, nights: 8,
      priceFrom: 112000,
      nextDate: "2026-11-22",
      badge: "New",
      accent: "#8A6A1F", accent2: "#4A2E10",
      highlights: [
        "Special-entry darshan at Tirumala Balaji",
        "Meenakshi Amman temple, Madurai",
        "Ramanathaswamy & 22 theerthams",
        "Dhanushkodi's sacred sands",
        "Vivekananda Rock at Kanyakumari"
      ],
      inclusions: [
        "8 nights comfortable hotels",
        "Daily sattvic breakfast and dinner",
        "AC vehicle for all transfers",
        "Guide, pandit and darshan assistance",
        "Special-entry darshan tickets at Tirumala"
      ],
      exclusions: [
        "Airfare to Chennai and from Trivandrum",
        "Lunches and personal expenses",
        "Additional seva/donations (optional)",
        "Travel insurance",
        "Anything not mentioned under inclusions"
      ],
      itinerary: [
        { day: 1, title: "Arrive Chennai", desc: "Arrive and visit the Kapaleeshwarar temple at Mylapore.", tags: ["Arrival"] },
        { day: 2, title: "Tirupati — Tirumala Darshan", desc: "Travel to Tirupati for special-entry darshan of Lord Venkateswara.", tags: ["Balaji Darshan"] },
        { day: 3, title: "Kanchipuram", desc: "The city of a thousand temples — Ekambareswarar and Kamakshi Amman.", tags: ["Temple Town"] },
        { day: 4, title: "Onward to Madurai", desc: "Travel to Madurai; evening at the Meenakshi Amman temple.", tags: ["Meenakshi"] },
        { day: 5, title: "Madurai Darshan", desc: "Morning darshan and the Thirumalai Nayakkar Mahal.", tags: ["Gopurams"] },
        { day: 6, title: "Madurai → Rameshwaram", desc: "Drive to the sacred island; darshan at Ramanathaswamy.", tags: ["Jyotirlinga"] },
        { day: 7, title: "Rameshwaram", desc: "The 22 theerthams and the sacred sands of Dhanushkodi.", tags: ["Dhanushkodi"] },
        { day: 8, title: "Rameshwaram → Kanyakumari", desc: "Sunset at land's end and the Vivekananda Rock Memorial.", tags: ["Three Seas"] },
        { day: 9, title: "Departure", desc: "Morning darshan at Devi Kanya Kumari, then transfer for departure.", tags: ["Departure"] }
      ]
    }
  ],

  /* Homepage "day-by-day" section pulls its days from this journey. */
  featuredItinerary: {
    journeyRef: "char-dham",
    title: "Char Dham Yatra — the classic 11-day pilgrimage",
    intro: "A glimpse of how we choreograph every dawn aarti, mountain drive and night's rest — so you carry home only the blessings, never the logistics.",
    facts: [
      { icon: "calendar", text: "11 days · 10 nights" },
      { icon: "peak",     text: "Max altitude 3,583 m (Kedarnath)" },
      { icon: "group",    text: "Small groups of 12–16 pilgrims" },
      { icon: "heli",     text: "Optional heli-darshan upgrades" }
    ]
  },

  destinations: [
    { name: "Varanasi", meta: "Ganga Aarti",     accent: "#7A2E33", wide: true },
    { name: "Kedarnath", meta: "Jyotirlinga",     accent: "#2E4A6B" },
    { name: "Tirupati",  meta: "Balaji Darshan",  accent: "#8A6A1F" },
    { name: "Vrindavan", meta: "Krishna Bhoomi",  accent: "#5A3E7A" },
    { name: "Rameshwaram", meta: "Char Dham",     accent: "#3E6B5A" },
    { name: "Khatu Shyam", meta: "Rajasthan",     accent: "#9C5B2E", wide: true }
  ],

  pillars: [
    { icon: "palace",   title: "Handpicked Heritage Stays", text: "Palace hotels and riverside retreats vetted in person — comfort that honours the journey." },
    { icon: "lotus",    title: "Learned Priests & Guides",  text: "Temple-affiliated pandits and scholars who open the meaning behind every ritual and darshan." },
    { icon: "route",    title: "Seamless Door-to-Door",     text: "Home pickup to home drop — flights, permits, aartis and VIP darshan handled end to end." },
    { icon: "thali",    title: "Pure Sattvic Cuisine",      text: "Freshly prepared vegetarian and Jain meals, honouring fasts and regional temple traditions." },
    { icon: "group",    title: "Small, Intimate Groups",    text: "Never a crowd. Intimate cohorts and private departures so the sacred stays personal." },
    { icon: "concierge",title: "24×7 Yatra Concierge",      text: "A dedicated Jaipur concierge and on-ground escort with you at every step of the way." }
  ],

  steps: [
    { title: "Share your intention", text: "Tell us the darshan in your heart, your dates and who travels with you." },
    { title: "We craft your yatra",  text: "Receive a bespoke day-by-day plan with stays, rituals and transfers." },
    { title: "Travel worry-free",    text: "A concierge and escort handle everything; you simply pray and be present." },
    { title: "Carry blessings home", text: "Return renewed, with prasad, photographs and memories that endure." }
  ],

  testimonials: [
    { name: "Meenakshi Agarwal", detail: "Char Dham · Kolkata", rating: 5, quote: "At 68, I never imagined reaching Kedarnath in such comfort. Every prayer was taken care of before I could even ask." },
    { name: "Rajeev & Sunita Iyer", detail: "South Trail · Bengaluru", rating: 5, quote: "The special darshan at Tirupati and the scholar who travelled with us made this far more than a holiday. Truly divine." },
    { name: "Harish Chandra Sharma", detail: "Kashi · Jaipur", rating: 5, quote: "A private boat at sunrise on the Ganga, and a pandit who explained every mantra. Faultless from Jaipur and back." }
  ]
};
