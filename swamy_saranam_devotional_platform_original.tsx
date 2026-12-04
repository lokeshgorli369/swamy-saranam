import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  MapPin,
  Calendar,
  Clock,
  Heart,
  Bookmark,
  Share2,
  PlusCircle,
  User,
  Bell,
  Menu,
  X,
  CheckCircle2,
  Navigation,
  Utensils,
  Music,
  ShieldCheck,
  Sparkles,
  Phone,
  Globe,
  Filter,
  LayoutGrid,
  List,
  Map as MapIcon,
  ExternalLink,
  AlertTriangle,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Lock,
  KeyRound,
  Send,
  QrCode,
  ChevronRight,
  LogOut,
  Users,
  BarChart3,
  Star,
  Flag,
  Check,
  Image as ImageIcon,
  Info,
  Compass,
  Upload,
  Maximize2,
  Loader2,
  Crosshair,
  MoreVertical
} from 'lucide-react';

// ============================================================================
// 1. TRANSLATIONS (ENGLISH & TELUGU)
// ============================================================================
const TRANSLATIONS = {
  en: {
    brand: 'Swamy Saranam',
    tagline: 'Sacred Devotional Community • Poojas, Annadanam & Satsangs Across India',
    navHome: 'Home',
    navNearby: 'Nearby Events',
    navAnnadanam: 'Annadanam',
    navPrograms: 'Devotional Programs',
    navOrganizer: 'Organizer',
    navAdmin: 'Admin',
    postPooja: 'Post Pooja',
    login: 'Login',
    register: 'Register',
    loginRegister: 'Login / Register',
    heroBadge: 'Swamiye Saranam Ayyappa • Om Namah Shivaya • Jai Sri Ram',
    heroTitle: 'Discover & Share Sacred Poojas, Invitations & Annadanam Seva',
    heroSubtitle:
      'Connect with devotees across India. Explore authentic pooja timings, invitation posters, Annadanam locations, and devotional bhajan programs near you.',
    searchPlaceholder: 'Search by deity, pooja name, temple mandapam, city, or PIN code...',
    exploreEvents: 'Explore Invitations',
    findNearMe: 'Find Events Near Me',
    latestPostersTitle: 'Latest Pooja Invitation Posters',
    latestPostersSubtitle: 'Newest community-uploaded invitations shown first • Click any poster for full details',
    upcomingEventsTitle: 'Upcoming Devotional Events',
    annadanamSectionTitle: 'Annadanam Seva',
    annadanamSectionSub: 'Sacred food offerings & prasadam distribution timings near you',
    programsSectionTitle: 'Devotional Programs',
    programsSectionSub: 'Ayyappa Bhajans, Padi Pooja, Harivarasanam & Satsang gatherings',
    interested: 'Interested',
    going: 'Going',
    save: 'Save',
    saved: 'Saved',
    share: 'Share',
    viewDetails: 'View Details',
    getDirections: 'Get Directions',
    allDeities: 'All Deities',
    allStates: 'All States',
    allMonths: 'All Months',
    sortUpcoming: 'Upcoming First',
    sortRecent: 'Recently Published',
    sortNearest: 'Nearest First',
    feedForYou: 'For You',
    feedLatest: 'Latest Posts',
    feedNearby: 'Nearby Events',
    feedUpcoming: 'Upcoming',
    feedPast: 'Past Events',
    privacyNote: 'Your current location is kept private and used only to find nearby poojas & directions.'
  },
  te: {
    brand: 'స్వామి శరణం',
    tagline: 'భక్తి సమాజ వేదిక • భారతదేశవ్యాప్తంగా పూజలు, అన్నదానం & భజన కార్యక్రమాలు',
    navHome: 'హోమ్',
    navNearby: 'సమీప పూజలు',
    navAnnadanam: 'అన్నదానం',
    navPrograms: 'భక్తి కార్యక్రమాలు',
    navOrganizer: 'నిర్వాహకులు',
    navAdmin: 'అడ్మిన్',
    postPooja: 'పూజ పోస్ట్ చేయండి',
    login: 'లాగిన్',
    register: 'రిజిస్టర్',
    loginRegister: 'లాగిన్ / రిజిస్టర్',
    heroBadge: 'స్వామియే శరణం అయ్యప్ప • ఓం నమః శివాయ • జై శ్రీరామ్',
    heroTitle: 'పవిత్ర పూజలు, ఆహ్వాన పత్రికలు & అన్నదాన సేవలను తెలుసుకోండి',
    heroSubtitle:
      'భారతదేశవ్యాప్తంగా ఉన్న భక్తులతో కనెక్ట్ అవ్వండి. పూజ సమయాలు, ఆహ్వాన పోస్టర్లు, అన్నదాన వివరాలు మరియు భజన కార్యక్రమాలను సులభంగా పొందండి.',
    searchPlaceholder: 'దేవుడు, పూజ పేరు, గ్రామం, నగరం లేదా పిన్ కోడ్ ద్వారా వెతకండి...',
    exploreEvents: 'ఆహ్వానాలు చూడండి',
    findNearMe: 'నా సమీపంలోని పూజలు',
    latestPostersTitle: 'తాజా పూజా ఆహ్వాన పోస్టర్లు',
    latestPostersSubtitle: 'కొత్తగా అప్‌లోడ్ చేసిన ఆహ్వాన పత్రికలు • పూర్తి వివరాల కోసం పోస్టర్‌పై క్లిక్ చేయండి',
    upcomingEventsTitle: 'రాబోయే భక్తి కార్యక్రమాలు',
    annadanamSectionTitle: 'అన్నదాన సేవ',
    annadanamSectionSub: 'మీ సమీపంలోని అన్నప్రసాద వితరణ సమయాలు & వివరాలు',
    programsSectionTitle: 'భక్తి కార్యక్రమాలు',
    programsSectionSub: 'అయ్యప్ప భజనలు, పడి పూజ, హరివరాసనం & సత్సంగ కార్యక్రమాలు',
    interested: 'ఆసక్తి ఉంది',
    going: 'హాజరవుతున్నాను',
    save: 'సేవ్',
    saved: 'సేవ్ చేయబడింది',
    share: 'షేర్',
    viewDetails: 'వివరాలు చూడండి',
    getDirections: 'దారి చూపండి',
    allDeities: 'అన్ని దేవతలు',
    allStates: 'అన్ని రాష్ట్రాలు',
    allMonths: 'అన్ని నెలలు',
    sortUpcoming: 'రాబోయేవి ముందుగా',
    sortRecent: 'తాజా పోస్టులు',
    sortNearest: 'దగ్గరలో ఉన్నవి',
    feedForYou: 'మీ కోసం',
    feedLatest: 'తాజా పోస్టులు',
    feedNearby: 'సమీప వేడుకలు',
    feedUpcoming: 'రాబోయేవి',
    feedPast: 'గత వేడుకలు',
    privacyNote: 'మీ ప్రస్తుత స్థానం గోప్యంగా ఉంచబడుతుంది మరియు సమీప పూజలను కనుగొనడానికి మాత్రమే ఉపయోగించబడుతుంది.'
  }
};

// ============================================================================
// 2. DEITY CATEGORIES & INITIAL SEED EVENTS
// ============================================================================
const DEITY_CATEGORIES = [
  { id: 'all', name: 'All Deities', nameTe: 'అన్ని దేవతలు', symbol: '🕉️' },
  { id: 'Ayyappa Swamy', name: 'Ayyappa Swamy', nameTe: 'అయ్యప్ప స్వామి', symbol: '🪔' },
  { id: 'Lord Shiva', name: 'Lord Shiva', nameTe: 'పరమశివుడు', symbol: '🔱' },
  { id: 'Hanuman', name: 'Hanuman', nameTe: 'ఆంజనేయ స్వామి', symbol: '🚩' },
  { id: 'Durga Devi', name: 'Durga Devi', nameTe: 'దుర్గా దేవి', symbol: '🌺' },
  { id: 'Lord Ganesha', name: 'Lord Ganesha', nameTe: 'వినాయకుడు', symbol: '🐘' },
  { id: 'Lord Venkateswara', name: 'Lord Venkateswara', nameTe: 'వేంకటేశ్వర స్వామి', symbol: '🙏' },
  { id: 'Sri Rama', name: 'Sri Rama', nameTe: 'శ్రీరాముడు', symbol: '🏹' },
  { id: 'Sri Krishna', name: 'Sri Krishna', nameTe: 'శ్రీకృష్ణుడు', symbol: '🦚' }
];

const INITIAL_EVENTS = [
  {
    id: 'ev-ayyappa-padi-101',
    deity: 'Ayyappa Swamy',
    category: 'Padi Pooja',
    title: 'Maha Padi Pooja, Harivarasanam & Annadanam Mahotsavam',
    titleTe: 'మహా పడి పూజ, హరివరాసనం & అన్నదాన మహోత్సవం',
    description:
      'All Ayyappa devotees and families are cordially invited to join the sacred 18-step Padi Pooja led by senior Guruswamys, followed by soulful Ayyappa Bhajans, Harivarasanam, and grand Annadanam prasadam.',
    date: '2026-12-18',
    startTime: '17:30',
    endTime: '21:30',
    location: 'Sri Dharma Sastha Mandapam, Kukatpally Housing Board',
    areaStreet: 'Phase 3, Temple Avenue',
    village: 'Kukatpally',
    district: 'Hyderabad',
    state: 'Telangana',
    pinCode: '500072',
    lat: 17.4948,
    lng: 78.3996,
    distanceKm: 3.4,
    status: 'Upcoming',
    featured: true,
    organizerId: 'usr-guru-01',
    organizerName: 'Guruswamy Raghavendra Rao',
    organizerPhone: '+91 98480 12345',
    showContact: true,
    hasAnnadanam: true,
    annadanamDetails: {
      timings: '20:00 - 22:00',
      foodInfo: 'Traditional South Indian Banana Leaf Annaprasadam, Payasam & Pulihora',
      capacity: '1,200 Devotees'
    },
    hasProgram: true,
    programDetails: {
      type: 'Padi Pooja & Harivarasanam',
      schedule: '5:30 PM Ganapathi Homam • 6:30 PM 18-Step Padi Pooja • 8:30 PM Harivarasanam'
    },
    interestedCount: 248,
    goingCount: 164,
    invitationImage: null,
    photos: [],
    videos: [],
    createdAt: '2026-12-02T10:30:00Z'
  },
  {
    id: 'ev-shiva-abhishekam-102',
    deity: 'Lord Shiva',
    category: 'Rudrabhishekam',
    title: 'Ekadasha Rudrabhishekam & Bilvarchana Seva',
    titleTe: 'ఏకాదశ రుద్రాభిషేకం & బిల్వార్చన సేవ',
    description:
      'Sacred morning Rudrabhishekam with Panchamritam, Rudraksha abhishekam, and collective Sri Rudram chanting for universal peace and well-being.',
    date: '2026-12-21',
    startTime: '06:30',
    endTime: '11:30',
    location: 'Sri Kashi Viswanatha Kalyana Vedika, MVP Colony',
    areaStreet: 'Sector 4, Beach Road Link',
    village: 'MVP Colony',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pinCode: '530017',
    lat: 17.7413,
    lng: 83.3341,
    distanceKm: 12.1,
    status: 'Upcoming',
    featured: true,
    organizerId: 'usr-shiva-02',
    organizerName: 'Pt. Subrahmanya Sharma',
    organizerPhone: '+91 94401 67890',
    showContact: true,
    hasAnnadanam: true,
    annadanamDetails: {
      timings: '12:00 PM - 2:30 PM',
      foodInfo: 'Satvik Annadanam with Mudda Pappu, Sambar, Curd Rice & Sweet Pongal',
      capacity: '800 Devotees'
    },
    hasProgram: true,
    programDetails: {
      type: 'Devotional Singing & Rudram Chanting',
      schedule: '6:30 AM Sankalpam • 7:30 AM Rudrabhishekam • 10:30 AM Shiva Panchakshari Bhajans'
    },
    interestedCount: 189,
    goingCount: 112,
    invitationImage: null,
    photos: [],
    videos: [],
    createdAt: '2026-12-01T14:15:00Z'
  },
  {
    id: 'ev-hanuman-chalisa-103',
    deity: 'Hanuman',
    category: 'Hanuman Chalisa Parayanam',
    title: '108 Hanuman Chalisa Akhanda Parayanam & Sundarakanda',
    titleTe: '108 హనుమాన్ చాలీసా అఖండ పారాయణం',
    description:
      'Join fellow devotees for collective 108 Hanuman Chalisa chanting, Sindoora Alankaram darshan, and Vada Mala offering.',
    date: '2026-12-26',
    startTime: '07:00',
    endTime: '13:00',
    location: 'Sri Panchamukha Anjaneya Satsang Bhavan, Dilsukhnagar',
    areaStreet: 'Chaitanyapuri Main Road',
    village: 'Dilsukhnagar',
    district: 'Hyderabad',
    state: 'Telangana',
    pinCode: '500060',
    lat: 17.3688,
    lng: 78.5247,
    distanceKm: 6.8,
    status: 'Upcoming',
    featured: false,
    organizerId: 'usr-hanuman-03',
    organizerName: 'Sri Rama Bhakta Samajam',
    organizerPhone: '+91 90001 55443',
    showContact: false,
    hasAnnadanam: true,
    annadanamDetails: {
      timings: '1:00 PM - 3:00 PM',
      foodInfo: 'Prasadam Bhojanam & Panchamritam',
      capacity: '600 Devotees'
    },
    hasProgram: true,
    programDetails: {
      type: 'Devotional Singing',
      schedule: '7:00 AM Suprabhatam • 8:00 AM 108 Hanuman Chalisa • 12:30 PM Maha Mangala Harathi'
    },
    interestedCount: 312,
    goingCount: 205,
    invitationImage: null,
    photos: [],
    videos: [],
    createdAt: '2026-11-30T09:00:00Z'
  },
  {
    id: 'ev-durga-kumkuma-104',
    deity: 'Durga Devi',
    category: 'Lalitha Sahasranama Kumkumarchana',
    title: 'Samuhika Sri Lalitha Sahasranama Kumkumarchana',
    titleTe: 'సామూహిక శ్రీ లలితా సహస్రనామ కుంకుమార్చన',
    description:
      'Auspicious Friday Kumkumarchana for Goddess Kanaka Durga with Vedic chanting, Suvasini Pooja, and traditional prasadam distribution.',
    date: '2026-12-25',
    startTime: '09:00',
    endTime: '12:30',
    location: 'Sri Bhavani Shankara Cultural Hall, Benz Circle',
    areaStreet: 'MG Road',
    village: 'Vijayawada',
    district: 'NTR District',
    state: 'Andhra Pradesh',
    pinCode: '520010',
    lat: 16.4971,
    lng: 80.6562,
    distanceKm: 18.5,
    status: 'Upcoming',
    featured: true,
    organizerId: 'usr-durga-04',
    organizerName: 'Mathru Seva Mandali',
    organizerPhone: '+91 98490 33221',
    showContact: true,
    hasAnnadanam: true,
    annadanamDetails: {
      timings: '12:30 PM - 2:00 PM',
      foodInfo: 'Chakkara Pongali, Pulihora & Full Annadanam Meal',
      capacity: '500 Devotees'
    },
    hasProgram: false,
    programDetails: null,
    interestedCount: 175,
    goingCount: 130,
    invitationImage: null,
    photos: [],
    videos: [],
    createdAt: '2026-11-29T16:45:00Z'
  },
  {
    id: 'ev-venkateswara-kalyanam-105',
    deity: 'Lord Venkateswara',
    category: 'Srinivasa Kalyanam',
    title: 'Sri Srinivasa Kalyana Mahotsavam & Govinda Namavali',
    titleTe: 'శ్రీ శ్రీనివాస కళ్యాణ మహోత్సవం',
    description:
      'Grand celestial wedding ceremony of Lord Sri Venkateswara Swamy with Sridevi and Bhudevi, accompanied by Annamacharya Sankeertanalu.',
    date: '2027-01-03',
    startTime: '09:30',
    endTime: '14:00',
    location: 'TTD Kalyana Mandapam Grounds, Jubilee Hills',
    areaStreet: 'Road No. 36',
    village: 'Jubilee Hills',
    district: 'Hyderabad',
    state: 'Telangana',
    pinCode: '500033',
    lat: 17.4319,
    lng: 78.4071,
    distanceKm: 5.1,
    status: 'Upcoming',
    featured: true,
    organizerId: 'usr-govinda-05',
    organizerName: 'Govinda Nama Seva Trust',
    organizerPhone: '+91 99890 77665',
    showContact: true,
    hasAnnadanam: false,
    annadanamDetails: null,
    hasProgram: true,
    programDetails: {
      type: 'Annamacharya Sankeertana & Bhajans',
      schedule: '9:30 AM Vishwaksena Pooja • 10:30 AM Kalyanam • 12:30 PM Maha Harathi'
    },
    interestedCount: 420,
    goingCount: 310,
    invitationImage: null,
    photos: [],
    videos: [],
    createdAt: '2026-12-03T07:20:00Z'
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Maha Padi Pooja & Annadanam Mahotsavam',
    message: '18-Step Padi Pooja starts at 5:30 PM in Kukatpally. Annadanam prasadam follows at 8:00 PM.',
    time: '15 mins ago',
    unread: true
  },
  {
    id: 'notif-2',
    title: 'New Srinivasa Kalyanam Invitation Posted',
    message: 'Govinda Nama Seva Trust shared a new invitation in Jubilee Hills, Hyderabad.',
    time: '2 hours ago',
    unread: true
  }
];

// ============================================================================
// 3. GEOLOCATION, GEOCODING, DISTANCE & IMAGE HELPERS
// ============================================================================
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  if (
    typeof lat1 !== 'number' ||
    typeof lon1 !== 'number' ||
    typeof lat2 !== 'number' ||
    typeof lon2 !== 'number'
  ) {
    return null;
  }
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(1));
}

function parseNominatimAddress(item) {
  const addr = item.address || {};
  const state = addr.state || '';
  const district = addr.state_district || addr.county || addr.city || '';
  const village = addr.suburb || addr.town || addr.village || addr.city || addr.locality || '';
  const areaStreet = [addr.road, addr.neighbourhood, addr.residential].filter(Boolean).join(', ');
  const pinCode = (addr.postcode || '').replace(/\D/g, '').slice(0, 6);
  const displayName = item.display_name || [village, district, state].filter(Boolean).join(', ');
  return {
    lat: parseFloat(item.lat),
    lng: parseFloat(item.lon),
    state,
    district,
    village,
    areaStreet,
    pinCode,
    displayName
  };
}

async function geocodeAddressQuery(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=in&limit=6&q=${encodeURIComponent(
    query
  )}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) throw new Error('Geocoding failed');
  const data = await res.json();
  return Array.isArray(data) ? data.map(parseNominatimAddress) : [];
}

async function reverseGeocodeCoords(lat, lng) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=${encodeURIComponent(
    lat
  )}&lon=${encodeURIComponent(lng)}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) throw new Error('Reverse geocoding failed');
  const data = await res.json();
  const parsed = parseNominatimAddress(data);
  return {
    ...parsed,
    location: parsed.displayName
  };
}

function openGoogleMapsDirections(event, userLocation) {
  const hasCoords = typeof event.lat === 'number' && typeof event.lng === 'number';
  const destination = hasCoords
    ? `${event.lat},${event.lng}`
    : encodeURIComponent(`${event.location}, ${event.village}, ${event.district}, ${event.state} ${event.pinCode || ''}`);
  let url = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
  if (userLocation && typeof userLocation.lat === 'number' && typeof userLocation.lng === 'number') {
    url += `&origin=${userLocation.lat},${userLocation.lng}`;
  }
  window.open(url, '_blank', 'noopener,noreferrer');
}

function compressImageToDataUrl(file, maxWidth = 1080, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatDisplayDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function getEffectiveStatus(event) {
  if (event.status === 'Cancelled' || event.status === 'Postponed') return event.status;
  const today = new Date().toISOString().slice(0, 10);
  if (event.date && event.date < today) return 'Completed';
  return event.status || 'Upcoming';
}

function statusBadgeStyle(status) {
  switch (status) {
    case 'Upcoming':
      return 'bg-emerald-50 text-emerald-900 border-emerald-200';
    case 'Postponed':
      return 'bg-amber-50 text-amber-900 border-amber-300';
    case 'Cancelled':
      return 'bg-rose-50 text-rose-900 border-rose-200';
    case 'Completed':
      return 'bg-stone-100 text-stone-700 border-stone-300';
    default:
      return 'bg-emerald-50 text-emerald-900 border-emerald-200';
  }
}

function buildPublicEventUrl(eventId) {
  if (typeof window === 'undefined') return `https://swamysaranam.org/?pooja=${eventId}`;
  const url = new URL(window.location.href);
  url.searchParams.set('pooja', eventId);
  return url.toString();
}

function normalizePhoneNumber(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    return digits.slice(-10);
  }
  return digits;
}

function formatIndianPhoneDisplay(rawPhone) {
  const norm = normalizePhoneNumber(rawPhone);
  if (norm.length === 10) {
    return `+91 ${norm.slice(0, 5)} ${norm.slice(5)}`;
  }
  return String(rawPhone || '').trim();
}

function generateSaltHex() {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint8Array(16);
    window.crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`;
}

async function hashPasswordSecure(password, salt) {
  const input = `${salt}:${password}:SwamySaranamAuthV1`;
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x1b873593;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ ch, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

function toSafeSessionUser(account) {
  if (!account) return null;
  const { passwordHash, salt, ...safeUser } = account;
  return safeUser;
}

// ============================================================================
// 4. LEAFLET INTERACTIVE MAP LOADER HOOK
// ============================================================================
function useLeafletLoader() {
  const [ready, setReady] = useState(() => typeof window !== 'undefined' && Boolean(window.L));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.L) {
      setReady(true);
      return;
    }

    if (!document.getElementById('leaflet-css-cdn')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css-cdn';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const existingScript = document.getElementById('leaflet-js-cdn');
    if (existingScript) {
      const onLoad = () => setReady(true);
      existingScript.addEventListener('load', onLoad);
      return () => existingScript.removeEventListener('load', onLoad);
    }

    const script = document.createElement('script');
    script.id = 'leaflet-js-cdn';
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => setReady(true);
    document.body.appendChild(script);
  }, []);

  return ready;
}

// ============================================================================
// 5. CUSTOM DEVOTIONAL LOGO & QR CODE COMPONENTS
// ============================================================================
function SwamySaranamLogo({ size = 'md' }) {
  const iconDim = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const titleSize = size === 'sm' ? 'text-base' : 'text-lg sm:text-xl';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconDim} rounded-2xl bg-gradient-to-br from-[#F6E2B3] via-[#E5B95C] to-[#9E7322] p-0.5 shadow-md shrink-0`}
      >
        <div className="w-full h-full rounded-[14px] bg-[#0D3B2E] flex items-center justify-center">
          <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" aria-hidden="true">
            <path
              d="M20 5C22.4 9.2 24 12.1 24 14.5C24 16.9 22.2 18.8 20 18.8C17.8 18.8 16 16.9 16 14.5C16 12.1 17.6 9.2 20 5Z"
              fill="#F6E2B3"
            />
            <path
              d="M20 8.5C21.2 10.8 22 12.4 22 13.8C22 15.1 21.1 16.2 20 16.2C18.9 16.2 18 15.1 18 13.8C18 12.4 18.8 10.8 20 8.5Z"
              fill="#E5B95C"
            />
            <path
              d="M8 22.5C11.5 22.5 15.5 23.2 20 23.2C24.5 23.2 28.5 22.5 32 22.5C30.4 27.6 25.7 30.8 20 30.8C14.3 30.8 9.6 27.6 8 22.5Z"
              fill="#E5B95C"
            />
            <path
              d="M13 33.5H27"
              stroke="#F6E2B3"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <div>
        <div className={`font-serif font-extrabold tracking-tight text-[#F6E2B3] leading-none ${titleSize}`}>
          Swamy Saranam
        </div>
        <div className="text-[10px] tracking-widest uppercase text-[#E5B95C] font-semibold mt-0.5">
          స్వామి శరణం
        </div>
      </div>
    </div>
  );
}

function EventQRCode({ value, size = 152 }) {
  const cells = 21;
  const seed = Array.from(String(value || 'swamysaranam')).reduce(
    (acc, ch, idx) => (acc * 31 + ch.charCodeAt(0) * (idx + 1)) % 1000003,
    7
  );

  const isFinder = (r, c) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= cells - 7;
    const inBottomLeft = r >= cells - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;
    const lr = inBottomLeft ? r - (cells - 7) : r;
    const lc = inTopRight ? c - (cells - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const rects = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (r >= 8 && r <= 12 && c >= 8 && c <= 12) continue;
      const finder = isFinder(r, c);
      const filled =
        finder !== null ? finder : ((seed + r * 37 + c * 53 + r * c * 11) % 7) < 3;
      if (filled) {
        rects.push(<rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0D3B2E" />);
      }
    }
  }

  return (
    <div className="inline-flex flex-col items-center p-3 bg-white rounded-2xl border-2 border-[#C89B3C]/60 shadow-sm">
      <svg
        width={size}
        height={size}
        viewBox={`-1 -1 ${cells + 2} ${cells + 2}`}
        className="block"
        role="img"
        aria-label="Event QR Code"
      >
        <rect x={-1} y={-1} width={cells + 2} height={cells + 2} fill="#FFFFFF" />
        {rects}
        <rect x={8.2} y={8.2} width={4.6} height={4.6} rx={1} fill="#0D3B2E" />
        <text
          x={10.5}
          y={11.4}
          textAnchor="middle"
          fontSize="2.7"
          fontWeight="bold"
          fill="#F6E2B3"
        >
          ॐ
        </text>
      </svg>
    </div>
  );
}

// ============================================================================
// 6. INTERACTIVE NEARBY EVENTS MAP & FINDER SECTION
// ============================================================================
function NearbyEventsLeafletMap({ events, userLocation, selectedMapEventId, onSelectMarker }) {
  const leafletReady = useLeafletLoader();
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);

  useEffect(() => {
    if (!leafletReady || !containerRef.current || mapRef.current) return;
    const L = window.L;
    const center = userLocation ? [userLocation.lat, userLocation.lng] : [17.4399, 78.4983];
    const map = L.map(containerRef.current, {
      center,
      zoom: userLocation ? 12 : 7,
      zoomControl: true
    });

    const cartoTiles = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        subdomains: 'abcd',
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }
    );

    const esriFallbackTiles = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 18,
        attribution: 'Tiles &copy; Esri'
      }
    );

    let tileErrorCount = 0;
    cartoTiles.on('tileerror', () => {
      tileErrorCount += 1;
      if (tileErrorCount >= 3 && map.hasLayer(cartoTiles)) {
        map.removeLayer(cartoTiles);
        esriFallbackTiles.addTo(map);
      }
    });

    cartoTiles.addTo(map);
    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, [leafletReady]);

  useEffect(() => {
    if (!leafletReady || !mapRef.current || !layerGroupRef.current) return;
    const L = window.L;
    const group = layerGroupRef.current;
    group.clearLayers();

    const bounds = [];

    if (userLocation && typeof userLocation.lat === 'number' && typeof userLocation.lng === 'number') {
      const userIcon = L.divIcon({
        className: 'swamy-user-pin',
        html: `<div style="width:18px;height:18px;border-radius:9999px;background:#2563eb;border:3px solid #ffffff;box-shadow:0 0 0 4px rgba(37,99,235,0.28);"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
        .bindTooltip('Your Location (Private)', { direction: 'top' })
        .addTo(group);
      bounds.push([userLocation.lat, userLocation.lng]);
    }

    events.forEach((ev) => {
      if (typeof ev.lat !== 'number' || typeof ev.lng !== 'number') return;
      const isSelected = selectedMapEventId === ev.id;
      const badgeBg = ev.hasAnnadanam ? '#d97706' : ev.hasProgram ? '#047857' : '#0D3B2E';
      const label = ev.hasAnnadanam ? '🍲' : ev.hasProgram ? '🪔' : '🕉️';
      const markerIcon = L.divIcon({
        className: 'swamy-event-pin',
        html: `<div style="width:${isSelected ? 38 : 32}px;height:${
          isSelected ? 38 : 32
        }px;border-radius:9999px;background:${badgeBg};color:#F6E2B3;border:3px solid ${
          isSelected ? '#F6E2B3' : '#ffffff'
        };display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;">${label}</div>`,
        iconSize: [isSelected ? 38 : 32, isSelected ? 38 : 32],
        iconAnchor: [isSelected ? 19 : 16, isSelected ? 19 : 16]
      });

      const marker = L.marker([ev.lat, ev.lng], { icon: markerIcon }).addTo(group);
      marker.on('click', () => onSelectMarker(ev));
      bounds.push([ev.lat, ev.lng]);
    });

    if (bounds.length > 0) {
      mapRef.current.fitBounds(bounds, { padding: [42, 42], maxZoom: 13 });
    }
  }, [leafletReady, events, userLocation, selectedMapEventId]);

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] rounded-3xl overflow-hidden border-2 border-[#C89B3C]/50 bg-[#E9EFEA]">
      <div ref={containerRef} className="w-full h-full z-10" />
      {!leafletReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#FCF9F2] text-xs font-bold text-[#0D3B2E]">
          Loading Interactive Map...
        </div>
      )}
    </div>
  );
}

function NearbyEventsSection({
  events,
  userLocation,
  onRequestNearby,
  detectingLocation,
  locationPermissionDenied,
  radiusKm,
  setRadiusKm,
  fallbackSearch,
  setFallbackSearch,
  onSelectEvent,
  onGetDirections,
  t
}) {
  const [selectedMarkerEvent, setSelectedMarkerEvent] = useState(null);
  const [nearbyLayout, setNearbyLayout] = useState('split'); // 'split' | 'map' | 'list'

  const activeMarker = selectedMarkerEvent
    ? events.find((e) => e.id === selectedMarkerEvent.id) || selectedMarkerEvent
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-gradient-to-r from-[#0D3B2E] via-[#134E3D] to-[#0D3B2E] text-[#FCF9F2] rounded-3xl p-6 border-2 border-[#C89B3C]/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="px-3 py-1 rounded-full bg-[#E5B95C]/20 border border-[#E5B95C]/50 text-[#F6E2B3] text-xs font-bold">
            Live GPS & Map Discovery
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#F6E2B3]">
            Nearby Pooja & Annadanam Finder
          </h2>
          <p className="text-xs text-[#D7E6DF]">{t.privacyNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRequestNearby}
            disabled={detectingLocation}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#E5B95C] to-[#C89B3C] text-[#0D3B2E] text-xs font-extrabold flex items-center gap-1.5 shadow"
          >
            <Crosshair className="w-4 h-4" />
            {detectingLocation ? 'Detecting Location...' : t.findNearMe}
          </button>

          <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/20">
            {[
              { id: 'split', label: 'Map + List' },
              { id: 'map', label: 'Map View' },
              { id: 'list', label: 'List View' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setNearbyLayout(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  nearbyLayout === m.id ? 'bg-[#F6E2B3] text-[#0D3B2E]' : 'text-[#FCF9F2]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Radius & Fallback City/PIN Controls */}
      <div className="bg-white rounded-2xl p-4 border border-[#C89B3C]/35 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-[#0D3B2E] mr-1">Distance:</span>
          {[
            { km: 0, label: 'All Nearby' },
            { km: 5, label: 'Within 5 km' },
            { km: 10, label: 'Within 10 km' },
            { km: 25, label: 'Within 25 km' },
            { km: 50, label: 'Within 50 km' }
          ].map((opt) => (
            <button
              key={opt.km}
              type="button"
              onClick={() => setRadiusKm(opt.km)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                radiusKm === opt.km
                  ? 'bg-[#0D3B2E] text-[#F6E2B3] border-[#0D3B2E]'
                  : 'bg-[#FCF9F2] text-stone-700 border-stone-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 min-w-[240px]">
          <Search className="w-4 h-4 text-[#C89B3C] shrink-0" />
          <input
            type="text"
            value={fallbackSearch}
            onChange={(e) => setFallbackSearch(e.target.value)}
            placeholder="Filter by city, district, village, or PIN..."
            className="w-full px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
          />
        </div>
      </div>

      {locationPermissionDenied && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            GPS location permission was not granted. You can still discover events by typing your city, district, village, or PIN code above.
          </span>
        </div>
      )}

      {/* Map + Selected Marker Card */}
      {nearbyLayout !== 'list' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 px-1">
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-3 h-3 rounded-full bg-[#0D3B2E] inline-block" /> Pooja Event
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-3 h-3 rounded-full bg-amber-600 inline-block" /> Annadanam Seva
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-3 h-3 rounded-full bg-emerald-700 inline-block" /> Devotional Program
            </span>
          </div>

          <NearbyEventsLeafletMap
            events={events}
            userLocation={userLocation}
            selectedMapEventId={activeMarker?.id}
            onSelectMarker={(ev) => setSelectedMarkerEvent(ev)}
          />

          {activeMarker && (
            <div className="bg-white rounded-2xl p-4 border-2 border-[#C89B3C] shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                {activeMarker.invitationImage ? (
                  <img
                    src={activeMarker.invitationImage}
                    alt={activeMarker.title}
                    className="w-16 h-20 object-contain rounded-xl bg-[#FCF9F2] border border-stone-200 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-20 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] flex items-center justify-center text-2xl shrink-0">
                    🪔
                  </div>
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#0D3B2E] text-[#F6E2B3] text-[10px] font-bold">
                      {activeMarker.deity}
                    </span>
                    {typeof activeMarker.computedDistanceKm === 'number' && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                        {activeMarker.computedDistanceKm} km away
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#0D3B2E] mt-1 break-words">
                    {activeMarker.title}
                  </h4>
                  <p className="text-xs text-stone-600">
                    {formatDisplayDate(activeMarker.date)} • {activeMarker.startTime}
                  </p>
                  <p className="text-xs text-stone-500 break-words mt-0.5">
                    {activeMarker.location}, {activeMarker.village}, {activeMarker.district}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => onSelectEvent(activeMarker)}
                  className="px-3.5 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold"
                >
                  {t.viewDetails}
                </button>
                <button
                  type="button"
                  onClick={() => onGetDirections(activeMarker)}
                  className="px-3.5 py-2 rounded-xl bg-amber-100 text-amber-950 text-xs font-bold flex items-center gap-1"
                >
                  <Navigation className="w-3.5 h-3.5" /> {t.getDirections}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMarkerEvent(null)}
                  className="p-2 text-stone-400 hover:text-stone-700"
                  aria-label="Close marker info"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Nearby Events List */}
      {nearbyLayout !== 'map' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="bg-white rounded-2xl p-4 border border-stone-200 hover:border-[#C89B3C] transition flex flex-col justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                {ev.invitationImage ? (
                  <img
                    src={ev.invitationImage}
                    alt={ev.title}
                    className="w-16 h-20 object-contain rounded-xl bg-[#FCF9F2] border border-stone-200 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-20 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] flex items-center justify-center text-2xl shrink-0">
                    🕉️
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#0D3B2E] text-[#F6E2B3] text-[10px] font-bold">
                      {ev.deity}
                    </span>
                    {typeof ev.computedDistanceKm === 'number' && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                        {ev.computedDistanceKm} km
                      </span>
                    )}
                  </div>
                  <h4
                    onClick={() => onSelectEvent(ev)}
                    className="font-serif font-bold text-sm text-[#0D3B2E] mt-1 cursor-pointer hover:text-[#9E7322] break-words"
                  >
                    {ev.title}
                  </h4>
                  <p className="text-[11px] text-stone-600 mt-0.5">
                    {formatDisplayDate(ev.date)} • {ev.startTime}
                  </p>
                  <p className="text-[11px] text-stone-500 break-words mt-0.5">
                    {ev.village}, {ev.district}, {ev.state}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => onSelectEvent(ev)}
                  className="px-3 py-1.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold"
                >
                  {t.viewDetails}
                </button>
                <button
                  type="button"
                  onClick={() => onGetDirections(ev)}
                  className="px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-[#0D3B2E] text-xs font-bold flex items-center gap-1"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C89B3C]" /> {t.getDirections}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. INVITATION POSTER CARD & UPCOMING EVENT CARD
// ============================================================================
function InvitationPosterCard({ event, onOpenDetails, onGetDirections, t }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasPoster = Boolean(event.invitationImage) && !imgFailed;

  return (
    <div className="bg-white rounded-3xl border border-[#C89B3C]/45 shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col justify-between">
      <div>
        <div
          onClick={onOpenDetails}
          className="relative w-full bg-gradient-to-b from-[#0D3B2E] via-[#134E3D] to-[#092920] cursor-pointer flex items-center justify-center overflow-hidden min-h-[250px] max-h-[340px]"
        >
          {hasPoster ? (
            <img
              src={event.invitationImage}
              alt={event.title}
              onError={() => setImgFailed(true)}
              className="w-full h-auto max-h-[340px] object-contain"
            />
          ) : (
            <div className="p-6 text-center text-[#FCF9F2] space-y-2.5">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#E5B95C]/20 border border-[#E5B95C]/50 flex items-center justify-center text-2xl">
                🪔
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E5B95C] text-[#0D3B2E] text-[10px] font-extrabold">
                {event.deity}
              </span>
              <p className="font-serif font-bold text-base text-[#F6E2B3] line-clamp-3">
                {event.title}
              </p>
              <p className="text-[11px] text-[#D7E6DF]">
                {formatDisplayDate(event.date)} • {event.village}
              </p>
            </div>
          )}

          {/* Badges: Annadanam ONLY when event.hasAnnadanam is true */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none">
            <span className="px-2.5 py-0.5 rounded-full bg-[#0D3B2E]/90 text-[#F6E2B3] border border-[#E5B95C]/50 text-[10px] font-bold">
              {event.deity}
            </span>
            {Boolean(event.hasAnnadanam) && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-[#0D3B2E] text-[10px] font-extrabold shadow">
                Annadanam
              </span>
            )}
          </div>
        </div>

        <div className="p-4 space-y-1.5">
          <h3
            onClick={onOpenDetails}
            className="font-serif font-bold text-sm sm:text-base text-[#0D3B2E] cursor-pointer hover:text-[#9E7322] line-clamp-2"
          >
            {event.title}
          </h3>
          <p className="text-xs text-stone-600 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
            <span>
              {formatDisplayDate(event.date)} • {event.startTime}
            </span>
          </p>
          <p className="text-xs text-stone-500 flex items-start gap-1.5 break-words">
            <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
            <span>
              {event.village}, {event.district}
            </span>
          </p>
        </div>
      </div>

      <div className="px-4 py-3 bg-[#FCF9F2] border-t border-stone-200 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenDetails}
          className="px-3.5 py-1.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold hover:bg-[#145240] transition"
        >
          {t.viewDetails}
        </button>
        <button
          type="button"
          onClick={onGetDirections}
          className="px-3 py-1.5 rounded-xl bg-white border border-stone-300 text-[#0D3B2E] text-xs font-bold hover:border-[#C89B3C] flex items-center gap-1 transition"
        >
          <Navigation className="w-3.5 h-3.5 text-[#C89B3C]" /> {t.getDirections}
        </button>
      </div>
    </div>
  );
}

function EventCard({
  event,
  lang,
  t,
  viewMode = 'card',
  isInterested,
  isGoing,
  isSaved,
  onToggleInterested,
  onToggleGoing,
  onToggleSave,
  onShare,
  onOpenDetails,
  onGetDirections
}) {
  const displayTitle = lang === 'te' && event.titleTe ? event.titleTe : event.title;
  const effectiveStatus = getEffectiveStatus(event);

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-2xl p-4 border border-stone-200 hover:border-[#C89B3C] transition flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#0D3B2E] text-[#F6E2B3] text-[11px] font-bold">
              {event.deity}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${statusBadgeStyle(effectiveStatus)}`}>
              {effectiveStatus}
            </span>
            {Boolean(event.hasAnnadanam) && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[11px] font-extrabold">
                Annadanam
              </span>
            )}
            {Boolean(event.hasProgram) && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-950 text-[11px] font-bold">
                {event.programDetails?.type || 'Devotional Program'}
              </span>
            )}
          </div>

          <h3
            onClick={onOpenDetails}
            className="font-serif font-bold text-base sm:text-lg text-[#0D3B2E] cursor-pointer hover:text-[#9E7322] break-words"
          >
            {displayTitle}
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" />
              {formatDisplayDate(event.date)} ({event.startTime} - {event.endTime})
            </span>
            <span className="flex items-start gap-1 break-words">
              <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
              <span>
                {event.location}, {event.village}, {event.district}, {event.state}
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleInterested}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              isInterested
                ? 'bg-amber-100 border-amber-400 text-amber-950'
                : 'bg-[#FCF9F2] border-stone-200 text-stone-700'
            }`}
          >
            {t.interested} ({event.interestedCount || 0})
          </button>
          <button
            type="button"
            onClick={onToggleGoing}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              isGoing
                ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                : 'bg-[#FCF9F2] border-stone-200 text-stone-700'
            }`}
          >
            {t.going} ({event.goingCount || 0})
          </button>
          <button
            type="button"
            onClick={onOpenDetails}
            className="px-3.5 py-1.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold"
          >
            {t.viewDetails}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#C89B3C]/40 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div className="p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="px-2.5 py-0.5 rounded-full bg-[#0D3B2E] text-[#F6E2B3] text-[11px] font-bold">
            {event.deity}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {Boolean(event.hasAnnadanam) && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-[#0D3B2E] text-[10px] font-extrabold">
                Annadanam
              </span>
            )}
            <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${statusBadgeStyle(effectiveStatus)}`}>
              {effectiveStatus}
            </span>
          </div>
        </div>

        <h3
          onClick={onOpenDetails}
          className="font-serif font-bold text-lg text-[#0D3B2E] cursor-pointer hover:text-[#9E7322] break-words"
        >
          {displayTitle}
        </h3>

        <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">{event.description}</p>

        <div className="space-y-1.5 text-xs text-stone-700 pt-1">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
            <span>
              {formatDisplayDate(event.date)} • {event.startTime} - {event.endTime}
            </span>
          </div>
          <div className="flex items-start gap-2 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
            <span className="min-w-0 flex-1 break-words">
              {event.location}, {event.village}, {event.district}, {event.state}
              {event.pinCode ? ` – ${event.pinCode}` : ''}
            </span>
          </div>
          {Boolean(event.hasProgram) && event.programDetails?.type && (
            <div className="flex items-center gap-2 text-emerald-900 font-semibold">
              <Music className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{event.programDetails.type}</span>
            </div>
          )}
        </div>
      </div>

      <div className="px-5 py-3.5 bg-[#FCF9F2] border-t border-stone-200 space-y-2.5">
        <div className="flex items-center justify-between gap-1.5">
          <button
            type="button"
            onClick={onToggleInterested}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold border transition ${
              isInterested
                ? 'bg-amber-100 border-amber-400 text-amber-950'
                : 'bg-white border-stone-200 text-stone-700 hover:border-[#C89B3C]'
            }`}
          >
            {t.interested} ({event.interestedCount || 0})
          </button>
          <button
            type="button"
            onClick={onToggleGoing}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold border transition ${
              isGoing
                ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                : 'bg-white border-stone-200 text-stone-700 hover:border-[#C89B3C]'
            }`}
          >
            {t.going} ({event.goingCount || 0})
          </button>
          <button
            type="button"
            onClick={onToggleSave}
            aria-label={t.save}
            className={`p-2 rounded-xl border transition ${
              isSaved
                ? 'bg-[#0D3B2E] text-[#F6E2B3] border-[#0D3B2E]'
                : 'bg-white border-stone-200 text-stone-700'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onShare}
            aria-label={t.share}
            className="p-2 rounded-xl bg-white border border-stone-200 text-stone-700 hover:border-[#C89B3C]"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenDetails}
            className="flex-1 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold hover:bg-[#145240] transition"
          >
            {t.viewDetails}
          </button>
          <button
            type="button"
            onClick={onGetDirections}
            className="py-2 px-3 rounded-xl bg-white border border-stone-300 text-[#0D3B2E] text-xs font-bold hover:border-[#C89B3C] flex items-center gap-1 transition"
          >
            <Navigation className="w-3.5 h-3.5 text-[#C89B3C]" /> {t.getDirections}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. EVENT DETAILS MODAL (SINGLE DATE & SINGLE LOCATION CARD + POSTER LIGHTBOX)
// ============================================================================
function EventDetailModal({
  event,
  t,
  isInterested,
  isGoing,
  isSaved,
  onToggleInterested,
  onToggleGoing,
  onToggleSave,
  onShare,
  onReport,
  onGetDirections,
  onClose
}) {
  const [lightboxImage, setLightboxImage] = useState(null);
  const effectiveStatus = getEffectiveStatus(event);

  const canonicalAddressParts = [
    event.areaStreet,
    event.village,
    event.district,
    event.state
  ].filter(
    (part) =>
      part &&
      !(event.location || '').toLowerCase().includes(String(part).trim().toLowerCase())
  );
  const secondaryAddressLine = `${canonicalAddressParts.join(', ')}${
    event.pinCode ? ` – ${event.pinCode}` : ''
  }`;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-[#FCF9F2] w-full max-w-3xl rounded-3xl border-2 border-[#C89B3C]/60 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Header */}
        <div className="bg-[#0D3B2E] text-[#FCF9F2] px-5 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="px-3 py-0.5 rounded-full bg-[#E5B95C] text-[#0D3B2E] text-xs font-extrabold">
              {event.deity}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${statusBadgeStyle(effectiveStatus)}`}>
              {effectiveStatus}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 text-white hover:bg-white/20 shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 overflow-x-hidden">
          {/* Invitation Poster Banner (if uploaded) */}
          {event.invitationImage && (
            <div className="relative bg-[#092920] rounded-2xl p-3 flex flex-col items-center justify-center border border-[#C89B3C]/40">
              <img
                src={event.invitationImage}
                alt={event.title}
                onClick={() => setLightboxImage(event.invitationImage)}
                className="max-h-[420px] w-auto max-w-full object-contain rounded-xl cursor-zoom-in"
              />
              <button
                type="button"
                onClick={() => setLightboxImage(event.invitationImage)}
                className="mt-2 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[#F6E2B3] text-xs font-bold flex items-center gap-1.5"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Enlarge Invitation Poster
              </button>
            </div>
          )}

          {/* 1. Event Name & 2. Event Description */}
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-[#0D3B2E] break-words">
              {event.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed break-words">
              {event.description}
            </p>
          </div>

          {/* 3. SINGLE Date & Timings Card + 4. SINGLE Location Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Single Date & Timings Card */}
            <div className="bg-white rounded-2xl p-4 border border-stone-200 space-y-2">
              <div className="flex items-center gap-2 text-[#0D3B2E] font-serif font-bold text-sm">
                <Calendar className="w-4 h-4 text-[#C89B3C] shrink-0" />
                <span>Date & Timings</span>
              </div>
              <p className="text-sm font-bold text-[#1F2421]">{formatDisplayDate(event.date)}</p>
              <p className="text-xs text-stone-600 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
                <span>
                  {event.startTime} – {event.endTime}
                </span>
              </p>
            </div>

            {/* Single Location Card */}
            <div className="bg-white rounded-2xl p-4 border border-stone-200 flex flex-col justify-between gap-3 min-w-0">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 text-[#0D3B2E] font-serif font-bold text-sm">
                  <MapPin className="w-4 h-4 text-[#C89B3C] shrink-0" />
                  <span>Location</span>
                </div>
                <p className="text-sm font-bold text-[#1F2421] break-words">{event.location}</p>
                {secondaryAddressLine && (
                  <p className="text-xs text-stone-600 break-words leading-relaxed">
                    {secondaryAddressLine}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={onGetDirections}
                  className="px-3.5 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#145240] transition"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#E5B95C]" /> {t.getDirections}
                </button>
              </div>
            </div>
          </div>

          {/* 5. Annadanam Information (Only if available) */}
          {Boolean(event.hasAnnadanam) && (
            <div className="bg-amber-50/90 rounded-2xl p-4 border border-amber-300 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-950 font-serif font-bold text-sm">
                <Utensils className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Annadanam Seva Details</span>
              </div>
              <p className="text-xs text-amber-950">
                <strong>Timings:</strong>{' '}
                {event.annadanamDetails?.timings || `${event.startTime} - ${event.endTime}`}
              </p>
              <p className="text-xs text-amber-950 break-words">
                <strong>Food / Prasadam Service:</strong>{' '}
                {event.annadanamDetails?.foodInfo || 'Sacred Annaprasadam served to all devotees'}
              </p>
            </div>
          )}

          {/* 6. Devotional Program Information (Only if available) */}
          {Boolean(event.hasProgram) && (
            <div className="bg-emerald-50/90 rounded-2xl p-4 border border-emerald-300 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-950 font-serif font-bold text-sm">
                <Music className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Devotional Program ({event.programDetails?.type || 'Satsang'})</span>
              </div>
              <p className="text-xs text-emerald-950 break-words">
                {event.programDetails?.schedule || 'Bhajans, Pooja & Harivarasanam'}
              </p>
            </div>
          )}

          {/* 7. Organizer Information */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-stone-400 font-bold">
                Organized By
              </p>
              <p className="text-sm font-bold text-[#0D3B2E]">{event.organizerName}</p>
              {event.showContact && event.organizerPhone && (
                <p className="text-xs text-stone-600 flex items-center gap-1 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#C89B3C]" /> {event.organizerPhone}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onReport}
              className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-700 text-xs font-bold flex items-center gap-1"
            >
              <Flag className="w-3.5 h-3.5" /> Report Post
            </button>
          </div>

          {/* 8. Additional Event Photos & Videos */}
          {Array.isArray(event.photos) && event.photos.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-serif font-bold text-sm text-[#0D3B2E]">Event Photos</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {event.photos.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Pooja photo ${idx + 1}`}
                    onClick={() => setLightboxImage(src)}
                    className="w-full h-32 object-cover rounded-xl border border-stone-200 cursor-zoom-in"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Participation Bar */}
        <div className="px-5 py-3.5 bg-white border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleInterested}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                isInterested
                  ? 'bg-amber-100 border-amber-400 text-amber-950'
                  : 'bg-[#FCF9F2] border-stone-300 text-[#0D3B2E]'
              }`}
            >
              {t.interested} ({event.interestedCount || 0})
            </button>
            <button
              type="button"
              onClick={onToggleGoing}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                isGoing
                  ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                  : 'bg-[#FCF9F2] border-stone-300 text-[#0D3B2E]'
              }`}
            >
              {t.going} ({event.goingCount || 0})
            </button>
            <button
              type="button"
              onClick={onToggleSave}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1 ${
                isSaved
                  ? 'bg-[#0D3B2E] text-[#F6E2B3] border-[#0D3B2E]'
                  : 'bg-[#FCF9F2] border-stone-300 text-[#0D3B2E]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" /> {isSaved ? t.saved : t.save}
            </button>
          </div>

          <button
            type="button"
            onClick={onShare}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#E5B95C] to-[#C89B3C] text-[#0D3B2E] text-xs font-extrabold flex items-center gap-1.5 shadow"
          >
            <Share2 className="w-3.5 h-3.5" /> {t.share} Invitation
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Full screen invitation"
            className="max-w-full max-h-[90vh] object-contain rounded-xl"
          />
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. SHARE & QR CODE INVITATION MODAL
// ============================================================================
function ShareQRModal({ event, onClose, triggerToast }) {
  const publicUrl = buildPublicEventUrl(event.id);
  const whatsappText = `🙏 *Swamy Saranam* 🙏\n\n*${event.title}* (${event.deity})\n📅 ${formatDisplayDate(
    event.date
  )} • ${event.startTime}\n📍 ${event.location}, ${event.village}, ${
    event.district
  }\n\nView full invitation & directions:\n${publicUrl}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      triggerToast('Swamy Saranam invitation link copied!');
    } catch {
      triggerToast('Invitation link ready to share.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FCF9F2] w-full max-w-md rounded-3xl border-2 border-[#C89B3C]/60 shadow-2xl overflow-hidden my-auto">
        <div className="bg-[#0D3B2E] text-[#FCF9F2] px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#F6E2B3]">Share Pooja Invitation</h3>
            <p className="text-[11px] text-[#C8D8D1]">Anyone with this link or QR can view without login</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Shared Link Preview Card */}
          <div className="bg-white rounded-2xl p-3.5 border border-[#C89B3C]/40 flex items-center gap-3">
            {event.invitationImage ? (
              <img
                src={event.invitationImage}
                alt={event.title}
                className="w-14 h-16 object-contain rounded-xl bg-[#FCF9F2] border border-stone-200 shrink-0"
              />
            ) : (
              <div className="w-14 h-16 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] flex items-center justify-center text-2xl shrink-0">
                🪔
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9E7322]">
                Swamy Saranam • {event.deity}
              </p>
              <p className="font-serif font-bold text-xs sm:text-sm text-[#0D3B2E] truncate">
                {event.title}
              </p>
              <p className="text-[11px] text-stone-500 truncate">{event.description}</p>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <EventQRCode value={publicUrl} size={156} />
            <p className="text-[11px] text-stone-500 mt-2">Scan QR code to open invitation</p>
          </div>

          <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-stone-300">
            <input
              type="text"
              readOnly
              value={publicUrl}
              className="flex-1 text-xs text-stone-700 bg-transparent focus:outline-none truncate"
            />
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-lg bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold shrink-0"
            >
              Copy Link
            </button>
          </div>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow"
          >
            <Share2 className="w-4 h-4" /> Share on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. VENUE PICKER MAP & CREATE / EDIT POOJA POST MODAL
// ============================================================================
function VenuePickerLeafletMap({ lat, lng, onSelectCoords }) {
  const leafletReady = useLeafletLoader();
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!leafletReady || !containerRef.current || mapRef.current) return;
    const L = window.L;
    const map = L.map(containerRef.current, {
      center: [lat, lng],
      zoom: 14,
      zoomControl: true
    });

    const cartoTiles = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        subdomains: 'abcd',
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }
    );

    const esriFallbackTiles = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 18,
        attribution: 'Tiles &copy; Esri'
      }
    );

    let errCount = 0;
    cartoTiles.on('tileerror', () => {
      errCount += 1;
      if (errCount >= 3 && map.hasLayer(cartoTiles)) {
        map.removeLayer(cartoTiles);
        esriFallbackTiles.addTo(map);
      }
    });

    cartoTiles.addTo(map);

    const marker = L.marker([lat, lng], { draggable: true }).addTo(map);
    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      onSelectCoords(Number(pos.lat.toFixed(6)), Number(pos.lng.toFixed(6)));
    });

    map.on('click', (e) => {
      onSelectCoords(Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6)));
    });

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [leafletReady]);

  useEffect(() => {
    if (!leafletReady || !mapRef.current || !markerRef.current) return;
    markerRef.current.setLatLng([lat, lng]);
    mapRef.current.setView([lat, lng], mapRef.current.getZoom());
  }, [leafletReady, lat, lng]);

  return (
    <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-stone-300 bg-[#E9EFEA]">
      <div ref={containerRef} className="w-full h-full z-10" />
      {!leafletReady && (
        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[#0D3B2E]">
          Loading Venue Map...
        </div>
      )}
    </div>
  );
}

function CreatePoojaModal({ initialData, onClose, onSubmit, triggerToast }) {
  const [deity, setDeity] = useState(initialData?.deity || 'Ayyappa Swamy');
  const [category, setCategory] = useState(initialData?.category || 'Padi Pooja');
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [date, setDate] = useState(initialData?.date || '2026-12-28');
  const [startTime, setStartTime] = useState(initialData?.startTime || '18:00');
  const [endTime, setEndTime] = useState(initialData?.endTime || '21:00');
  const [status, setStatus] = useState(initialData?.status || 'Upcoming');

  // Venue Address & Coordinates
  const [location, setLocation] = useState(initialData?.location || '');
  const [areaStreet, setAreaStreet] = useState(initialData?.areaStreet || '');
  const [village, setVillage] = useState(initialData?.village || '');
  const [district, setDistrict] = useState(initialData?.district || '');
  const [state, setState] = useState(initialData?.state || 'Telangana');
  const [pinCode, setPinCode] = useState(initialData?.pinCode || '');
  const [lat, setLat] = useState(typeof initialData?.lat === 'number' ? initialData.lat : 17.4399);
  const [lng, setLng] = useState(typeof initialData?.lng === 'number' ? initialData.lng : 78.4983);
  const [venueConfirmed, setVenueConfirmed] = useState(Boolean(initialData));

  // Map Search & GPS
  const [locationSearchQuery, setLocationSearchQuery] = useState('');
  const [locationResults, setLocationResults] = useState([]);
  const [searchingPlace, setSearchingPlace] = useState(false);
  const [detectingGps, setDetectingGps] = useState(false);

  // Annadanam (Defaults to false unless enabled by organizer)
  const [hasAnnadanam, setHasAnnadanam] = useState(Boolean(initialData?.hasAnnadanam));
  const [annadanamTimings, setAnnadanamTimings] = useState(
    initialData?.annadanamDetails?.timings || '20:00 - 22:00'
  );
  const [annadanamFoodInfo, setAnnadanamFoodInfo] = useState(
    initialData?.annadanamDetails?.foodInfo || 'Traditional South Indian Annaprasadam'
  );

  // Devotional Program
  const [hasProgram, setHasProgram] = useState(Boolean(initialData?.hasProgram));
  const [programType, setProgramType] = useState(
    initialData?.programDetails?.type || 'Ayyappa Bhajans & Harivarasanam'
  );
  const [programSchedule, setProgramSchedule] = useState(
    initialData?.programDetails?.schedule || '6:00 PM Pooja • 7:30 PM Bhajans • 8:30 PM Harivarasanam'
  );

  // Contact & Media
  const [showContact, setShowContact] = useState(
    initialData?.showContact !== undefined ? initialData.showContact : true
  );
  const [invitationImage, setInvitationImage] = useState(initialData?.invitationImage || null);
  const [photos, setPhotos] = useState(Array.isArray(initialData?.photos) ? initialData.photos : []);
  const [uploadingMedia, setUploadingMedia] = useState(false);

  const handleUseCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      triggerToast('Geolocation is not supported on this device.', 'info');
      return;
    }
    setDetectingGps(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const nextLat = Number(pos.coords.latitude.toFixed(6));
        const nextLng = Number(pos.coords.longitude.toFixed(6));
        setLat(nextLat);
        setLng(nextLng);
        try {
          const addr = await reverseGeocodeCoords(nextLat, nextLng);
          if (addr.state) setState(addr.state);
          if (addr.district) setDistrict(addr.district);
          if (addr.village) setVillage(addr.village);
          if (addr.areaStreet) setAreaStreet(addr.areaStreet);
          if (addr.pinCode) setPinCode(addr.pinCode);
          if (!location.trim() && addr.displayName) setLocation(addr.displayName);
          triggerToast('Current location detected! Please confirm your exact event venue.');
        } catch {
          triggerToast('GPS coordinates pinned on map. Please fill address details.');
        } finally {
          setDetectingGps(false);
        }
      },
      () => {
        setDetectingGps(false);
        triggerToast('Location permission denied. You can search or click on the map.', 'info');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSearchVenue = async () => {
    if (!locationSearchQuery.trim()) return;
    setSearchingPlace(true);
    try {
      const results = await geocodeAddressQuery(locationSearchQuery.trim());
      setLocationResults(results);
      if (results.length === 0) {
        triggerToast('No matching locations found. Try another village, city, or PIN code.', 'info');
      }
    } catch {
      triggerToast('Location search temporarily unavailable. Click directly on the map.', 'info');
    } finally {
      setSearchingPlace(false);
    }
  };

  const handleSelectSearchResult = (item) => {
    setLat(item.lat);
    setLng(item.lng);
    if (item.state) setState(item.state);
    if (item.district) setDistrict(item.district);
    if (item.village) setVillage(item.village);
    if (item.areaStreet) setAreaStreet(item.areaStreet);
    if (item.pinCode) setPinCode(item.pinCode);
    if (!location.trim()) setLocation(item.displayName);
    setLocationResults([]);
    setVenueConfirmed(true);
  };

  const handleMapMarkerMove = async (nextLat, nextLng) => {
    setLat(nextLat);
    setLng(nextLng);
    try {
      const addr = await reverseGeocodeCoords(nextLat, nextLng);
      if (addr.state) setState(addr.state);
      if (addr.district) setDistrict(addr.district);
      if (addr.village) setVillage(addr.village);
      if (addr.areaStreet) setAreaStreet(addr.areaStreet);
      if (addr.pinCode) setPinCode(addr.pinCode);
    } catch {
      // Keep manual address fields
    }
  };

  const handlePosterUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, 1200, 0.85);
      setInvitationImage(dataUrl);
      triggerToast('Invitation poster uploaded!');
    } catch {
      triggerToast('Could not process image. Please try another file.', 'info');
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleAdditionalPhotosUpload = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 6);
    if (files.length === 0) return;
    setUploadingMedia(true);
    try {
      const compressed = await Promise.all(
        files.map((f) => compressImageToDataUrl(f, 960, 0.8))
      );
      setPhotos((prev) => [...prev, ...compressed].slice(0, 8));
      triggerToast(`${compressed.length} photo(s) added!`);
    } catch {
      triggerToast('Some photos could not be processed.', 'info');
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !location.trim() || !village.trim() || !district.trim()) {
      triggerToast('Please complete the pooja title and venue address.', 'info');
      return;
    }
    if (!venueConfirmed) {
      triggerToast('Please confirm the event venue location on the map before publishing.', 'info');
      return;
    }

    onSubmit({
      deity,
      category,
      title: title.trim(),
      description: description.trim(),
      date,
      startTime,
      endTime,
      status,
      location: location.trim(),
      areaStreet: areaStreet.trim(),
      village: village.trim(),
      district: district.trim(),
      state: state.trim(),
      pinCode: pinCode.trim(),
      lat,
      lng,
      showContact,
      hasAnnadanam,
      annadanamDetails: hasAnnadanam
        ? {
            timings: annadanamTimings.trim(),
            foodInfo: annadanamFoodInfo.trim()
          }
        : null,
      hasProgram,
      programDetails: hasProgram
        ? {
            type: programType.trim(),
            schedule: programSchedule.trim()
          }
        : null,
      invitationImage,
      photos
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-[#FCF9F2] w-full max-w-3xl rounded-3xl border-2 border-[#C89B3C]/60 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        <div className="bg-[#0D3B2E] text-[#FCF9F2] px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#F6E2B3]">
              {initialData ? 'Edit Pooja Invitation' : 'Create Devotional Pooja Post'}
            </h3>
            <p className="text-[11px] text-[#C8D8D1]">
              Publishes immediately to the Swamy Saranam homepage & Nearby Events map
            </p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* 1. Deity & Pooja Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Deity Name *</label>
              <select
                value={deity}
                onChange={(e) => setDeity(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm"
              >
                {DEITY_CATEGORIES.filter((d) => d.id !== 'all').map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Pooja Category *</label>
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., Padi Pooja, Rudrabhishekam, Kumkumarchana"
                className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Pooja Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Maha Padi Pooja & Harivarasanam Mahotsavam"
              className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Pooja Description *</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share pooja significance, sankalpam details, dress code, and devotee invitation message..."
              className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Pooja Date *</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Start Time *</label>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D3B2E] mb-1">End Time *</label>
              <input
                type="time"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Event Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
              >
                <option value="Upcoming">Upcoming</option>
                <option value="Postponed">Postponed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* 2. Event Venue & Interactive Map Selection */}
          <div className="bg-white rounded-2xl p-4 border border-[#C89B3C]/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="font-serif font-bold text-sm text-[#0D3B2E] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C89B3C]" /> Event Venue Location & Map
              </h4>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={detectingGps}
                className="px-3 py-1.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold flex items-center gap-1.5 self-start"
              >
                <Crosshair className="w-3.5 h-3.5 text-[#E5B95C]" />
                {detectingGps ? 'Detecting GPS...' : 'Use My Current Location'}
              </button>
            </div>

            {/* Search Location on Map */}
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={locationSearchQuery}
                  onChange={(e) => setLocationSearchQuery(e.target.value)}
                  placeholder="Search village, city, landmark, or PIN code..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                />
                <button
                  type="button"
                  onClick={handleSearchVenue}
                  disabled={searchingPlace}
                  className="px-3.5 py-2 rounded-xl bg-amber-100 text-amber-950 text-xs font-bold shrink-0"
                >
                  {searchingPlace ? 'Searching...' : 'Search Location'}
                </button>
              </div>

              {locationResults.length > 0 && (
                <div className="bg-[#FCF9F2] rounded-xl border border-stone-300 divide-y divide-stone-200 max-h-40 overflow-y-auto">
                  {locationResults.map((res, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSelectSearchResult(res)}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-amber-50 text-[#0D3B2E]"
                    >
                      {res.displayName}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <VenuePickerLeafletMap lat={lat} lng={lng} onSelectCoords={handleMapMarkerMove} />
            <p className="text-[11px] text-stone-500">
              Click anywhere on the map or drag the pin to adjust the exact venue ({lat.toFixed(4)}, {lng.toFixed(4)}).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0D3B2E] mb-1">
                  Temple / Mandapam / Complete Venue Name *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Sri Dharma Sastha Mandapam, Kukatpally"
                  className="w-full px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Area / Street</label>
                <input
                  type="text"
                  value={areaStreet}
                  onChange={(e) => setAreaStreet(e.target.value)}
                  placeholder="Road No., Colony, Landmark"
                  className="w-full px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D3B2E] mb-1">City / Town / Village *</label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D3B2E] mb-1">District *</label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#0D3B2E] mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0D3B2E] mb-1">PIN Code</label>
                  <input
                    type="text"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="500072"
                    className="w-full px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-[#0D3B2E] pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={venueConfirmed}
                onChange={(e) => setVenueConfirmed(e.target.checked)}
                className="rounded border-stone-400 text-[#0D3B2E]"
              />
              <span>I confirm this event venue location and map pin are accurate *</span>
            </label>
          </div>

          {/* 3. Annadanam & Devotional Program Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-stone-200 space-y-2.5">
              <label className="flex items-center gap-2 text-xs font-bold text-[#0D3B2E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasAnnadanam}
                  onChange={(e) => setHasAnnadanam(e.target.checked)}
                />
                <span>Annadanam Available at this Pooja</span>
              </label>
              {hasAnnadanam && (
                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    value={annadanamTimings}
                    onChange={(e) => setAnnadanamTimings(e.target.value)}
                    placeholder="Annadanam Timings (e.g., 12:30 PM - 2:30 PM)"
                    className="w-full px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                  <input
                    type="text"
                    value={annadanamFoodInfo}
                    onChange={(e) => setAnnadanamFoodInfo(e.target.value)}
                    placeholder="Prasadam / Food details"
                    className="w-full px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-4 border border-stone-200 space-y-2.5">
              <label className="flex items-center gap-2 text-xs font-bold text-[#0D3B2E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasProgram}
                  onChange={(e) => setHasProgram(e.target.checked)}
                />
                <span>Include Devotional Program (Bhajans / Padi Pooja)</span>
              </label>
              {hasProgram && (
                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    value={programType}
                    onChange={(e) => setProgramType(e.target.value)}
                    placeholder="Program Type (e.g., Ayyappa Bhajans)"
                    className="w-full px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                  <input
                    type="text"
                    value={programSchedule}
                    onChange={(e) => setProgramSchedule(e.target.value)}
                    placeholder="Program Schedule"
                    className="w-full px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
              )}
            </div>
          </div>

          {/* 4. Invitation Poster & Photos Upload */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200 space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#0D3B2E] flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-[#C89B3C]" /> Pooja Invitation Poster & Photos
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="border-2 border-dashed border-[#C89B3C]/60 rounded-2xl p-4 text-center cursor-pointer hover:bg-[#FCF9F2] transition block">
                <Upload className="w-5 h-5 mx-auto text-[#0D3B2E] mb-1" />
                <span className="block text-xs font-bold text-[#0D3B2E]">
                  {invitationImage ? 'Change Invitation Poster' : 'Upload Main Invitation Poster'}
                </span>
                <span className="block text-[10px] text-stone-500 mt-0.5">
                  Displayed prominently on the homepage
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePosterUpload}
                  className="hidden"
                />
              </label>

              <label className="border-2 border-dashed border-stone-300 rounded-2xl p-4 text-center cursor-pointer hover:bg-[#FCF9F2] transition block">
                <ImageIcon className="w-5 h-5 mx-auto text-stone-600 mb-1" />
                <span className="block text-xs font-bold text-[#0D3B2E]">
                  Add Pooja / Annadanam Photos ({photos.length})
                </span>
                <span className="block text-[10px] text-stone-500 mt-0.5">
                  Upload up to 8 event photos
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleAdditionalPhotosUpload}
                  className="hidden"
                />
              </label>
            </div>

            {uploadingMedia && (
              <p className="text-xs text-amber-800 font-semibold">Optimizing uploaded images...</p>
            )}

            {invitationImage && (
              <div className="relative inline-block bg-[#092920] p-2 rounded-xl">
                <img
                  src={invitationImage}
                  alt="Invitation preview"
                  className="max-h-44 w-auto object-contain rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setInvitationImage(null)}
                  className="absolute -top-2 -right-2 p-1 rounded-full bg-rose-600 text-white shadow"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showContact}
              onChange={(e) => setShowContact(e.target.checked)}
            />
            <span>Display my contact number on this invitation for devotee inquiries</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs sm:text-sm font-extrabold hover:bg-[#145240] transition shadow"
            >
              {initialData ? 'Save Changes' : 'Publish Pooja Invitation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 12. AUTHENTICATION MODAL (PHONE + PASSWORD, OTP REGISTRATION & RECOVERY)
// ============================================================================
function AuthModal({
  initialMode = 'login',
  accounts,
  onClose,
  onLoginSuccess,
  onRegisterAccount,
  onResetPassword,
  triggerToast
}) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot'
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Login State
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Registration State
  const [regPhone, setRegPhone] = useState('');
  const [regOtpSent, setRegOtpSent] = useState(false);
  const [regGeneratedOtp, setRegGeneratedOtp] = useState('');
  const [regOtpInput, setRegOtpInput] = useState('');
  const [regPhoneVerified, setRegPhoneVerified] = useState(false);
  const [regVerifiedNormalized, setRegVerifiedNormalized] = useState('');
  const [regFullName, setRegFullName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regCity, setRegCity] = useState('Hyderabad');
  const [regDistrict, setRegDistrict] = useState('Hyderabad');
  const [regState, setRegState] = useState('Telangana');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  // Forgot Password State
  const [forgotPhone, setForgotPhone] = useState('');
  const [forgotOtpSent, setForgotOtpSent] = useState(false);
  const [forgotGeneratedOtp, setForgotGeneratedOtp] = useState('');
  const [forgotOtpInput, setForgotOtpInput] = useState('');
  const [forgotOtpVerified, setForgotOtpVerified] = useState(false);
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setAuthError('');
  }, [initialMode]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setAuthError('');
  };

  // --- LOGIN WITH MOBILE NUMBER & PASSWORD ---
  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const norm = normalizePhoneNumber(loginPhone);
    if (norm.length < 10) {
      setAuthError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!loginPassword) {
      setAuthError('Please enter your account password.');
      return;
    }

    const matchedAccount = accounts.find(
      (acc) => normalizePhoneNumber(acc.phone) === norm
    );
    if (!matchedAccount) {
      setAuthError('No account found with this mobile number. Please register first.');
      return;
    }
    if (!matchedAccount.passwordHash || !matchedAccount.salt) {
      setAuthError('This account uses Google Sign-In or needs a password reset via Forgot Password.');
      return;
    }

    setSubmitting(true);
    try {
      const computedHash = await hashPasswordSecure(loginPassword, matchedAccount.salt);
      if (computedHash !== matchedAccount.passwordHash) {
        setAuthError('Incorrect password. Please try again or reset via Forgot Password.');
        setSubmitting(false);
        return;
      }
      onLoginSuccess(toSafeSessionUser(matchedAccount));
    } catch {
      setAuthError('Unable to verify credentials right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // --- REGISTRATION OTP & ACCOUNT CREATION ---
  const handleSendRegisterOtp = () => {
    setAuthError('');
    const norm = normalizePhoneNumber(regPhone);
    if (norm.length < 10) {
      setAuthError('Please enter a valid 10-digit mobile number to receive OTP.');
      return;
    }
    const duplicate = accounts.find((acc) => normalizePhoneNumber(acc.phone) === norm);
    if (duplicate) {
      setAuthError('An account with this mobile number already exists. Please log in instead.');
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setRegGeneratedOtp(code);
    setRegOtpInput(code);
    setRegOtpSent(true);
    setRegPhoneVerified(false);
    triggerToast(`Verification OTP sent to ${formatIndianPhoneDisplay(regPhone)} (OTP: ${code})`);
  };

  const handleVerifyRegisterOtp = () => {
    setAuthError('');
    if (!regOtpInput.trim() || regOtpInput.trim() !== regGeneratedOtp) {
      setAuthError('Invalid OTP entered. Please check the 6-digit code and try again.');
      return;
    }
    const norm = normalizePhoneNumber(regPhone);
    setRegPhoneVerified(true);
    setRegVerifiedNormalized(norm);
    triggerToast('Mobile number verified successfully!');
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const norm = normalizePhoneNumber(regPhone);

    if (norm.length < 10) {
      setAuthError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!regPhoneVerified || regVerifiedNormalized !== norm) {
      setAuthError('Please verify your mobile number using OTP before creating your account.');
      return;
    }
    const duplicate = accounts.find((acc) => normalizePhoneNumber(acc.phone) === norm);
    if (duplicate) {
      setAuthError('An account with this mobile number already exists. Please log in instead.');
      return;
    }
    if (!regFullName.trim() || !regUsername.trim()) {
      setAuthError('Please enter your Full Name and Username.');
      return;
    }
    if (regPassword.length < 6) {
      setAuthError('Password must be at least 6 characters long.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setAuthError('Password and Confirm Password do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const salt = generateSaltHex();
      const passwordHash = await hashPasswordSecure(regPassword, salt);
      const formattedPhone = formatIndianPhoneDisplay(regPhone);
      const newAccount = {
        id: `usr-${norm}-${Date.now().toString(36)}`,
        username: regUsername.trim().replace(/^@+/, ''),
        fullName: regFullName.trim(),
        phone: formattedPhone,
        hidePhone: true,
        city: regCity.trim() || 'Hyderabad',
        district: regDistrict.trim() || 'Hyderabad',
        state: regState.trim() || 'Telangana',
        role: 'user',
        passwordHash,
        salt,
        createdAt: new Date().toISOString()
      };
      onRegisterAccount(newAccount);
      onLoginSuccess(toSafeSessionUser(newAccount));
    } catch {
      setAuthError('Could not complete registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // --- FORGOT PASSWORD VIA OTP ---
  const handleSendForgotOtp = () => {
    setAuthError('');
    const norm = normalizePhoneNumber(forgotPhone);
    if (norm.length < 10) {
      setAuthError('Please enter your registered 10-digit mobile number.');
      return;
    }
    const existing = accounts.find((acc) => normalizePhoneNumber(acc.phone) === norm);
    if (!existing) {
      setAuthError('No account found with this mobile number.');
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setForgotGeneratedOtp(code);
    setForgotOtpInput(code);
    setForgotOtpSent(true);
    setForgotOtpVerified(false);
    triggerToast(`Password reset OTP sent to ${formatIndianPhoneDisplay(forgotPhone)} (OTP: ${code})`);
  };

  const handleVerifyForgotOtp = () => {
    setAuthError('');
    if (!forgotOtpInput.trim() || forgotOtpInput.trim() !== forgotGeneratedOtp) {
      setAuthError('Invalid OTP entered. Please check the 6-digit code.');
      return;
    }
    setForgotOtpVerified(true);
    triggerToast('OTP verified! Enter your new password below.');
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const norm = normalizePhoneNumber(forgotPhone);
    const existing = accounts.find((acc) => normalizePhoneNumber(acc.phone) === norm);
    if (!existing) {
      setAuthError('Account not found for this mobile number.');
      return;
    }
    if (!forgotOtpVerified) {
      setAuthError('Please verify your mobile number with OTP first.');
      return;
    }
    if (forgotNewPassword.length < 6) {
      setAuthError('New password must be at least 6 characters long.');
      return;
    }
    if (forgotNewPassword !== forgotConfirmPassword) {
      setAuthError('New Password and Confirm Password do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const salt = generateSaltHex();
      const newHash = await hashPasswordSecure(forgotNewPassword, salt);
      onResetPassword(existing.id, newHash, salt);
      setLoginPhone(existing.phone);
      setLoginPassword('');
      setForgotOtpSent(false);
      setForgotOtpVerified(false);
      setForgotNewPassword('');
      setForgotConfirmPassword('');
      switchMode('login');
      triggerToast('Password updated successfully! Please log in with your new password.');
    } catch {
      setAuthError('Unable to reset password. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // --- GOOGLE LOGIN (PERSISTENT ACCOUNT) ---
  const handleGoogleDemoLogin = () => {
    const googleId = 'usr-google-ayyappa';
    const existingGoogle = accounts.find((a) => a.id === googleId);
    if (existingGoogle) {
      onLoginSuccess(toSafeSessionUser(existingGoogle));
      return;
    }
    const googleAccount = {
      id: googleId,
      username: 'saranam_devotee',
      fullName: 'Karthikeya Sharma',
      phone: '+91 98480 99887',
      hidePhone: true,
      city: 'Hyderabad',
      district: 'Hyderabad',
      state: 'Telangana',
      role: 'user',
      createdAt: new Date().toISOString()
    };
    onRegisterAccount(googleAccount);
    onLoginSuccess(toSafeSessionUser(googleAccount));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FCF9F2] w-full max-w-md rounded-3xl border-2 border-[#C89B3C]/60 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        <div className="bg-[#0D3B2E] text-[#FCF9F2] px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#F6E2B3]">
              {mode === 'login'
                ? 'Devotee Login'
                : mode === 'register'
                ? 'Create Devotee Account'
                : 'Reset Account Password'}
            </h3>
            <p className="text-[11px] text-[#C8D8D1]">
              {mode === 'forgot'
                ? 'Verify your mobile number via OTP to set a new password'
                : 'Post pooja invitations, save events & manage your devotional posts'}
            </p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {/* Login / Register Mode Switcher */}
          {mode !== 'forgot' && (
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white border border-stone-200">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2 rounded-lg text-xs font-bold transition ${
                  mode === 'login' ? 'bg-[#0D3B2E] text-[#F6E2B3]' : 'text-stone-600 hover:text-[#0D3B2E]'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`py-2 rounded-lg text-xs font-bold transition ${
                  mode === 'register' ? 'bg-[#0D3B2E] text-[#F6E2B3]' : 'text-stone-600 hover:text-[#0D3B2E]'
                }`}
              >
                Register
              </button>
            </div>
          )}

          {/* Error Alert Banner */}
          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold">{authError}</p>
                {authError.includes('already exists') && (
                  <button
                    type="button"
                    onClick={() => {
                      setLoginPhone(regPhone);
                      switchMode('login');
                    }}
                    className="mt-1 underline font-bold text-[#0D3B2E]"
                  >
                    Switch to Login →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ================= 1. LOGIN FORM ================= */}
          {mode === 'login' && (
            <form onSubmit={handlePasswordLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#0D3B2E] mb-1">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    placeholder="+91 98480 00000"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-[#0D3B2E]">Password *</label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPhone(loginPhone);
                      switchMode('forgot');
                    }}
                    className="text-[11px] font-bold text-[#9E7322] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((prev) => !prev)}
                    aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#0D3B2E]"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] font-bold text-xs sm:text-sm hover:bg-[#145240] transition shadow"
              >
                {submitting ? 'Signing In...' : 'Login with Mobile & Password'}
              </button>
            </form>
          )}

          {/* ================= 2. REGISTRATION FORM ================= */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                    placeholder="e.g., Srikanth Reddy"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0D3B2E] mb-1">Username *</label>
                  <input
                    type="text"
                    required
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="srikanth_seva"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                  />
                </div>
              </div>

              {/* Mobile Phone + OTP Verification */}
              <div className="p-3 rounded-2xl bg-white border border-stone-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#0D3B2E]">
                    Mobile Phone Number *
                  </label>
                  {regPhoneVerified && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> OTP Verified
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="tel"
                    required
                    value={regPhone}
                    onChange={(e) => {
                      setRegPhone(e.target.value);
                      if (normalizePhoneNumber(e.target.value) !== regVerifiedNormalized) {
                        setRegPhoneVerified(false);
                      }
                    }}
                    placeholder="+91 98480 00000"
                    className="flex-1 px-3 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleSendRegisterOtp}
                    className="px-3 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold shrink-0 hover:bg-[#145240]"
                  >
                    {regOtpSent ? 'Resend OTP' : 'Send OTP'}
                  </button>
                </div>

                {regOtpSent && !regPhoneVerified && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg">
                      <span>Demo OTP sent:</span>
                      <strong className="tracking-widest">{regGeneratedOtp}</strong>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={regOtpInput}
                        onChange={(e) => setRegOtpInput(e.target.value)}
                        placeholder="Enter 6-digit OTP"
                        className="flex-1 px-3 py-2 rounded-xl bg-[#FCF9F2] border border-[#C89B3C] text-xs font-bold tracking-widest"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyRegisterOtp}
                        className="px-3.5 py-2 rounded-xl bg-amber-500 text-[#0D3B2E] text-xs font-extrabold shrink-0"
                      >
                        Verify OTP
                      </button>
                    </div>
                  </div>
                )}

                <p className="text-[10px] text-stone-500">
                  Your mobile number is kept private by default in your profile.
                </p>
              </div>

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#0D3B2E] mb-1">
                    Create Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      className="w-full pl-3 pr-9 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((prev) => !prev)}
                      aria-label={showRegPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#0D3B2E]"
                    >
                      {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0D3B2E] mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showRegConfirmPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full pl-3 pr-9 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegConfirmPassword((prev) => !prev)}
                      aria-label={showRegConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#0D3B2E]"
                    >
                      {showRegConfirmPassword ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Location Profile Details */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-[#0D3B2E] mb-1">City / Village</label>
                  <input
                    type="text"
                    value={regCity}
                    onChange={(e) => setRegCity(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#0D3B2E] mb-1">District</label>
                  <input
                    type="text"
                    value={regDistrict}
                    onChange={(e) => setRegDistrict(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#0D3B2E] mb-1">State</label>
                  <input
                    type="text"
                    value={regState}
                    onChange={(e) => setRegState(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] font-bold text-xs sm:text-sm hover:bg-[#145240] transition shadow"
              >
                {submitting ? 'Creating Account...' : 'Verify & Create Account'}
              </button>
            </form>
          )}

          {/* ================= 3. FORGOT PASSWORD FORM ================= */}
          {mode === 'forgot' && (
            <form onSubmit={handleResetPasswordSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#0D3B2E] mb-1">
                  Registered Mobile Number *
                </label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    required
                    value={forgotPhone}
                    onChange={(e) => {
                      setForgotPhone(e.target.value);
                      setForgotOtpVerified(false);
                    }}
                    placeholder="+91 98480 00000"
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleSendForgotOtp}
                    className="px-3 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold shrink-0"
                  >
                    {forgotOtpSent ? 'Resend OTP' : 'Send OTP'}
                  </button>
                </div>
              </div>

              {forgotOtpSent && !forgotOtpVerified && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg">
                    <span>Verification OTP:</span>
                    <strong className="tracking-widest">{forgotGeneratedOtp}</strong>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={forgotOtpInput}
                      onChange={(e) => setForgotOtpInput(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#C89B3C] text-xs font-bold tracking-widest"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyForgotOtp}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 text-[#0D3B2E] text-xs font-extrabold shrink-0"
                    >
                      Verify OTP
                    </button>
                  </div>
                </div>
              )}

              {forgotOtpVerified && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-[#0D3B2E] mb-1">
                      New Password *
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showForgotPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={forgotNewPassword}
                        onChange={(e) => setForgotNewPassword(e.target.value)}
                        placeholder="Create new password (min 6 chars)"
                        className="w-full pl-9 pr-10 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setShowForgotPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#0D3B2E]"
                      >
                        {showForgotPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0D3B2E] mb-1">
                      Confirm New Password *
                    </label>
                    <input
                      type={showForgotPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={forgotConfirmPassword}
                      onChange={(e) => setForgotConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] font-bold text-xs sm:text-sm hover:bg-[#145240] transition"
                  >
                    {submitting ? 'Updating Password...' : 'Reset Password'}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => switchMode('login')}
                className="w-full py-2 text-xs font-bold text-[#0D3B2E] hover:underline"
              >
                ← Back to Login
              </button>
            </form>
          )}

          {mode !== 'forgot' && (
            <>
              <div className="relative flex items-center justify-center py-1">
                <div className="border-t border-stone-300 w-full" />
                <span className="bg-[#FCF9F2] px-3 text-[11px] text-stone-500 font-semibold">OR</span>
                <div className="border-t border-stone-300 w-full" />
              </div>

              <button
                type="button"
                onClick={handleGoogleDemoLogin}
                className="w-full py-2.5 px-4 rounded-xl bg-white border border-stone-300 text-[#0D3B2E] font-bold text-xs sm:text-sm hover:bg-stone-50 transition flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4 text-[#C89B3C]" /> Continue with Google
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileModal({
  user,
  setUser,
  onUpdateAccountProfile,
  events,
  savedIds,
  goingIds,
  interestedIds,
  onClose,
  onSelectEvent,
  onEditEvent,
  onDeleteEvent,
  onCreateNew,
  onLogout
}) {
  const [tab, setTab] = useState('saved');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [confirmDeletePost, setConfirmDeletePost] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editFullName, setEditFullName] = useState(user.fullName || '');
  const [editCity, setEditCity] = useState(user.city || '');
  const [editDistrict, setEditDistrict] = useState(user.district || '');
  const [editState, setEditState] = useState(user.state || '');

  const myPosts = events.filter((e) => e.organizerId === user.id);
  const savedPosts = events.filter((e) => savedIds.includes(e.id));
  const participatingPosts = events.filter((e) => goingIds.includes(e.id) || interestedIds.includes(e.id));

  const activeList =
    tab === 'saved' ? savedPosts : tab === 'participating' ? participatingPosts : myPosts;

  const handleConfirmDelete = () => {
    if (!confirmDeletePost) return;
    onDeleteEvent(confirmDeletePost.id);
    setConfirmDeletePost(null);
    setOpenMenuId(null);
  };

  return (
    <div
      onClick={() => setOpenMenuId(null)}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FCF9F2] w-full max-w-2xl rounded-3xl border-2 border-[#C89B3C]/60 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col relative"
      >
        <div className="bg-[#0D3B2E] text-[#FCF9F2] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#E5B95C] text-[#0D3B2E] font-serif font-extrabold text-lg flex items-center justify-center">
              {user.fullName?.[0] || 'S'}
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#F6E2B3]">{user.fullName}</h3>
              <p className="text-xs text-[#C8D8D1]">
                @{user.username} • {user.city}, {user.state}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/75 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="bg-white p-3.5 rounded-2xl border border-stone-200 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                Mobile: <strong>{user.hidePhone ? 'Private (Hidden from public)' : user.phone}</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const updated = { ...user, hidePhone: !user.hidePhone };
                    setUser(updated);
                    if (onUpdateAccountProfile) onUpdateAccountProfile(updated);
                  }}
                  className="px-3 py-1 rounded-lg bg-[#FCF9F2] border border-stone-300 font-bold text-[#0D3B2E]"
                >
                  {user.hidePhone ? 'Show Number' : 'Keep Private'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfile((prev) => !prev)}
                  className="px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 font-bold text-[#0D3B2E]"
                >
                  {editingProfile ? 'Cancel Edit' : 'Edit Profile'}
                </button>
              </div>
            </div>

            {editingProfile && (
              <div className="pt-2.5 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#0D3B2E] mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#0D3B2E] mb-1">City / Village</label>
                  <input
                    type="text"
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#0D3B2E] mb-1">District</label>
                  <input
                    type="text"
                    value={editDistrict}
                    onChange={(e) => setEditDistrict(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#0D3B2E] mb-1">State</label>
                  <input
                    type="text"
                    value={editState}
                    onChange={(e) => setEditState(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#FCF9F2] border border-stone-300 text-xs"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const updated = {
                        ...user,
                        fullName: editFullName.trim() || user.fullName,
                        city: editCity.trim() || user.city,
                        district: editDistrict.trim() || user.district,
                        state: editState.trim() || user.state
                      };
                      setUser(updated);
                      if (onUpdateAccountProfile) onUpdateAccountProfile(updated);
                      setEditingProfile(false);
                    }}
                    className="px-4 py-1.5 rounded-lg bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold"
                  >
                    Save Profile
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'saved', label: `Saved (${savedPosts.length})` },
              { id: 'participating', label: `Participating (${participatingPosts.length})` },
              { id: 'myposts', label: `My Posts (${myPosts.length})` }
            ].map((tb) => (
              <button
                key={tb.id}
                onClick={() => {
                  setTab(tb.id);
                  setOpenMenuId(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  tab === tb.id ? 'bg-[#0D3B2E] text-[#F6E2B3]' : 'bg-white text-stone-700 border border-stone-200'
                }`}
              >
                {tb.label}
              </button>
            ))}
          </div>

          {activeList.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white border border-stone-200 text-center space-y-2.5">
              <p className="font-serif font-bold text-sm text-[#0D3B2E]">
                {tab === 'myposts'
                  ? 'You have not posted any pooja invitations yet'
                  : tab === 'saved'
                  ? 'No saved pooja invitations yet'
                  : 'No participating events yet'}
              </p>
              <p className="text-xs text-stone-500">
                {tab === 'myposts'
                  ? 'Share a pooja invitation, Annadanam, or bhajan program with devotees across India.'
                  : 'Explore pooja invitations on the homepage to save or RSVP.'}
              </p>
              {tab === 'myposts' && (
                <button
                  onClick={() => {
                    onClose();
                    onCreateNew();
                  }}
                  className="mt-1 px-4 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-[#E5B95C]" /> Post Pooja
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {activeList.map((ev) => {
                const isOwnPost = ev.organizerId === user.id;
                return (
                  <div
                    key={ev.id}
                    className="p-3.5 rounded-2xl bg-white border border-stone-200 hover:border-[#C89B3C] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative"
                  >
                    <div
                      onClick={() => {
                        onClose();
                        onSelectEvent(ev);
                      }}
                      className="min-w-0 flex-1 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className="px-2 py-0.5 rounded-full bg-[#0D3B2E] text-[#F6E2B3] text-[10px] font-bold">
                          {ev.deity}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${statusBadgeStyle(getEffectiveStatus(ev))}`}>
                          {getEffectiveStatus(ev)}
                        </span>
                      </div>
                      <p className="text-sm font-serif font-bold text-[#0D3B2E] hover:text-[#9E7322] break-words">
                        {ev.title}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">
                        {formatDisplayDate(ev.date)} • {ev.village}, {ev.district}
                      </p>
                    </div>

                    {tab === 'myposts' && isOwnPost ? (
                      <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectEvent(ev);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold hover:bg-[#145240] transition"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onEditEvent(ev);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-[#0D3B2E] text-xs font-bold hover:border-[#C89B3C] flex items-center gap-1 transition"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>

                        <div className="relative">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuId((prev) => (prev === ev.id ? null : ev.id));
                            }}
                            aria-label="Post options"
                            title="More options"
                            className="p-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-[#0D3B2E] hover:border-[#C89B3C] transition"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {openMenuId === ev.id && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 mt-1.5 w-40 bg-white rounded-xl shadow-xl border border-stone-200 py-1 z-30"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onClose();
                                  onEditEvent(ev);
                                }}
                                className="w-full px-3.5 py-2 text-left text-xs font-bold text-[#0D3B2E] hover:bg-[#FCF9F2] flex items-center gap-2"
                              >
                                <Edit3 className="w-3.5 h-3.5 text-[#C89B3C]" /> Edit Post
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setConfirmDeletePost(ev);
                                }}
                                className="w-full px-3.5 py-2 text-left text-xs font-bold text-rose-700 hover:bg-rose-50 flex items-center gap-2"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Delete Post
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectEvent(ev);
                        }}
                        className="p-1.5 text-stone-400 hover:text-[#0D3B2E] shrink-0 self-end sm:self-center"
                        aria-label="View Details"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-6 py-3.5 bg-white border-t border-stone-200 flex justify-between items-center">
          <button
            onClick={onLogout}
            className="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold">
            Done
          </button>
        </div>

        {/* Delete Post Confirmation Popup */}
        {confirmDeletePost && (
          <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#FCF9F2] w-full max-w-md rounded-3xl border-2 border-rose-300 shadow-2xl overflow-hidden">
              <div className="bg-rose-900 text-white px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-300" />
                  <h4 className="font-serif font-bold text-base">Delete this post?</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmDeletePost(null)}
                  className="text-white/80 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div className="p-3 rounded-xl bg-white border border-stone-200">
                  <p className="text-xs font-bold text-[#0D3B2E]">{confirmDeletePost.title}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {formatDisplayDate(confirmDeletePost.date)} • {confirmDeletePost.village}, {confirmDeletePost.district}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  Are you sure you want to delete this pooja event? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setConfirmDeletePost(null)}
                    className="px-4 py-2 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-700 hover:bg-stone-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmDelete}
                    className="px-4 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold hover:bg-rose-800 flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 13. ORGANIZER DASHBOARD VIEW
// ============================================================================
function OrganizerDashboardView({ user, events, onEditEvent, onDeleteEvent, onCreateNew, onSendUpdate }) {
  const [updateInputs, setUpdateInputs] = useState({});
  const [confirmDeleteEvent, setConfirmDeleteEvent] = useState(null);
  const myEvents = user ? events.filter((e) => e.organizerId === user.id) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-bold">
            Organizer Seva Portal
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0D3B2E] mt-2">
            Manage Your Pooja & Annadanam Events
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Edit invitation posters, update timings, and send alerts to interested devotees.
          </p>
        </div>
        <button
          onClick={onCreateNew}
          className="px-5 py-3 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] font-bold text-sm flex items-center gap-2 shadow-md"
        >
          <PlusCircle className="w-4 h-4 text-[#E5B95C]" /> Create New Pooja Post
        </button>
      </div>

      <div className="space-y-4">
        {myEvents.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-[#C89B3C]/40 text-center space-y-2">
            <p className="font-serif font-bold text-lg text-[#0D3B2E]">No pooja events created by your account yet</p>
            <p className="text-xs text-stone-600">
              Sign in and click "Create New Pooja Post" to publish your first pooja or Annadanam invitation.
            </p>
          </div>
        ) : (
          myEvents.map((ev) => (
            <div
              key={ev.id}
              className="bg-white rounded-2xl p-5 border border-[#C89B3C]/40 shadow-sm space-y-4"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0D3B2E] text-[#F6E2B3] text-[11px] font-bold">
                      {ev.deity}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${statusBadgeStyle(getEffectiveStatus(ev))}`}>
                      {getEffectiveStatus(ev)}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#0D3B2E] mt-1">{ev.title}</h3>
                  <p className="text-xs text-stone-600">
                    {formatDisplayDate(ev.date)} • {ev.village}, {ev.district} • Interested: {ev.interestedCount} • Going: {ev.goingCount}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEditEvent(ev)}
                    className="px-3.5 py-2 rounded-xl bg-[#FCF9F2] border border-stone-300 text-[#0D3B2E] text-xs font-bold flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => setConfirmDeleteEvent(ev)}
                    className="px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                <input
                  type="text"
                  value={updateInputs[ev.id] || ''}
                  onChange={(e) => setUpdateInputs((prev) => ({ ...prev, [ev.id]: e.target.value }))}
                  placeholder="Send timing, Annadanam, or venue update to interested devotees..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#FCF9F2] border border-stone-200 text-xs sm:text-sm"
                />
                <button
                  onClick={() => {
                    onSendUpdate(ev.id, updateInputs[ev.id] || '');
                    setUpdateInputs((prev) => ({ ...prev, [ev.id]: '' }));
                  }}
                  className="px-4 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold flex items-center gap-1.5 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" /> Notify Devotees
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {confirmDeleteEvent && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FCF9F2] w-full max-w-md rounded-3xl border-2 border-rose-300 shadow-2xl overflow-hidden">
            <div className="bg-rose-900 text-white px-5 py-4 flex items-center justify-between">
              <h4 className="font-serif font-bold text-base">Delete this post?</h4>
              <button onClick={() => setConfirmDeleteEvent(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-xs sm:text-sm text-stone-700">
                Are you sure you want to delete <strong>{confirmDeleteEvent.title}</strong>? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setConfirmDeleteEvent(null)}
                  className="px-4 py-2 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    onDeleteEvent(confirmDeleteEvent.id);
                    setConfirmDeleteEvent(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 14. ADMIN DASHBOARD VIEW
// ============================================================================
function AdminDashboardView({
  events,
  reportedEvents,
  onToggleFeatured,
  onAdminDeleteEvent,
  onClearReport,
  onBroadcastAnnouncement
}) {
  const [adminTab, setAdminTab] = useState('posts'); // 'posts' | 'reports' | 'announcements'
  const [announcementText, setAnnouncementText] = useState('');
  const [confirmAdminDelete, setConfirmAdminDelete] = useState(null);

  const totalAnnadanam = events.filter((e) => e.hasAnnadanam).length;
  const totalInterested = events.reduce((acc, e) => acc + (e.interestedCount || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="bg-[#0D3B2E] text-[#FCF9F2] rounded-3xl p-6 border-2 border-[#C89B3C]/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#E5B95C]/20 border border-[#E5B95C]/50 text-[#F6E2B3] text-xs font-bold">
            Community Moderation & Governance
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#F6E2B3] mt-2">
            Swamy Saranam Admin Dashboard
          </h2>
          <p className="text-xs text-[#C8D8D1] mt-1">
            Review reported posts, feature authentic devotional events, and manage community announcements.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-white/10 rounded-2xl px-4 py-2.5 border border-[#E5B95C]/30">
            <div className="text-lg font-serif font-extrabold text-[#F6E2B3]">{events.length}</div>
            <div className="text-[10px] text-[#C8D8D1]">Total Poojas</div>
          </div>
          <div className="bg-white/10 rounded-2xl px-4 py-2.5 border border-[#E5B95C]/30">
            <div className="text-lg font-serif font-extrabold text-[#F6E2B3]">{totalAnnadanam}</div>
            <div className="text-[10px] text-[#C8D8D1]">Annadanam</div>
          </div>
          <div className="bg-white/10 rounded-2xl px-4 py-2.5 border border-[#E5B95C]/30">
            <div className="text-lg font-serif font-extrabold text-[#F6E2B3]">{totalInterested}</div>
            <div className="text-[10px] text-[#C8D8D1]">Devotee RSVPs</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'posts', label: `All Pooja Posts (${events.length})` },
          { id: 'reports', label: `Reported Posts (${reportedEvents.length})` },
          { id: 'announcements', label: 'Send Community Announcement' }
        ].map((tb) => (
          <button
            key={tb.id}
            onClick={() => setAdminTab(tb.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              adminTab === tb.id
                ? 'bg-[#0D3B2E] text-[#F6E2B3]'
                : 'bg-white text-stone-700 border border-stone-200'
            }`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      {adminTab === 'posts' && (
        <div className="space-y-3">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="bg-white rounded-2xl p-4 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-[#0D3B2E] text-[#F6E2B3] text-[10px] font-bold">
                    {ev.deity}
                  </span>
                  {ev.featured && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10px] font-bold">
                      Featured
                    </span>
                  )}
                  <span className="text-[11px] text-stone-500">by {ev.organizerName}</span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#0D3B2E] mt-1">{ev.title}</h4>
                <p className="text-xs text-stone-500">
                  {formatDisplayDate(ev.date)} • {ev.village}, {ev.district}, {ev.state}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onToggleFeatured(ev.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    ev.featured
                      ? 'bg-amber-100 border-amber-300 text-amber-950'
                      : 'bg-[#FCF9F2] border-stone-300 text-[#0D3B2E]'
                  }`}
                >
                  {ev.featured ? 'Unfeature' : 'Feature Post'}
                </button>
                <button
                  onClick={() => setConfirmAdminDelete(ev)}
                  className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {adminTab === 'reports' && (
        <div className="space-y-3">
          {reportedEvents.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-stone-200 text-center">
              <p className="font-serif font-bold text-sm text-[#0D3B2E]">No reported posts pending review</p>
              <p className="text-xs text-stone-500 mt-1">All active pooja invitations comply with community guidelines.</p>
            </div>
          ) : (
            reportedEvents.map((rep) => {
              const target = events.find((e) => e.id === rep.eventId);
              if (!target) return null;
              return (
                <div
                  key={rep.eventId}
                  className="bg-white rounded-2xl p-4 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10px] font-bold">
                      Reported ({rep.count})
                    </span>
                    <h4 className="font-serif font-bold text-sm text-[#0D3B2E] mt-1">{target.title}</h4>
                    <p className="text-xs text-stone-500">Organizer: {target.organizerName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onClearReport(rep.eventId)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 text-xs font-bold"
                    >
                      Approve & Dismiss
                    </button>
                    <button
                      onClick={() => setConfirmAdminDelete(target)}
                      className="px-3 py-1.5 rounded-xl bg-rose-700 text-white text-xs font-bold"
                    >
                      Remove Post
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {adminTab === 'announcements' && (
        <div className="bg-white rounded-2xl p-5 border border-stone-200 space-y-3 max-w-2xl">
          <h4 className="font-serif font-bold text-base text-[#0D3B2E]">
            Broadcast Devotional Announcement
          </h4>
          <textarea
            rows={3}
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            placeholder="Write an auspicious announcement or reminder for all Swamy Saranam devotees..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs sm:text-sm"
          />
          <button
            onClick={() => {
              if (!announcementText.trim()) return;
              onBroadcastAnnouncement(announcementText.trim());
              setAnnouncementText('');
            }}
            className="px-5 py-2.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" /> Publish Notification
          </button>
        </div>
      )}

      {confirmAdminDelete && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FCF9F2] w-full max-w-md rounded-3xl border-2 border-rose-300 shadow-2xl overflow-hidden">
            <div className="bg-rose-900 text-white px-5 py-4 flex items-center justify-between">
              <h4 className="font-serif font-bold text-base">Remove this post?</h4>
              <button onClick={() => setConfirmAdminDelete(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-xs sm:text-sm text-stone-700">
                Remove <strong>{confirmAdminDelete.title}</strong> from Swamy Saranam?
              </p>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setConfirmAdminDelete(null)}
                  className="px-4 py-2 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    onAdminDeleteEvent(confirmAdminDelete.id);
                    setConfirmAdminDelete(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold"
                >
                  Yes, Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 15. DEDICATED ANNADANAM & DEVOTIONAL PROGRAMS SECTIONS
// ============================================================================
function AnnadanamSection({ events, onSelectEvent, onGetDirections, t }) {
  const annadanamEvents = events.filter((e) => Boolean(e.hasAnnadanam));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-gradient-to-r from-amber-50 via-[#FCF9F2] to-amber-50 rounded-3xl p-6 border border-amber-300/70">
        <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-950 text-xs font-extrabold">
          Annadanam Mahadanam
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0D3B2E] mt-2">
          {t.annadanamSectionTitle}
        </h2>
        <p className="text-xs sm:text-sm text-stone-700 mt-1">{t.annadanamSectionSub}</p>
      </div>

      {annadanamEvents.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-stone-200 text-center">
          <p className="font-serif font-bold text-[#0D3B2E]">No Annadanam listings available right now</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {annadanamEvents.map((ev) => (
            <div
              key={ev.id}
              className="bg-white rounded-3xl border border-amber-300/60 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
            >
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500 text-[#0D3B2E] text-xs font-extrabold flex items-center gap-1">
                    <Utensils className="w-3.5 h-3.5" /> Annadanam Seva
                  </span>
                  <span className="text-xs font-bold text-[#0D3B2E]">{ev.deity}</span>
                </div>

                <h3
                  onClick={() => onSelectEvent(ev)}
                  className="font-serif font-bold text-lg text-[#0D3B2E] cursor-pointer hover:text-[#9E7322]"
                >
                  {ev.title}
                </h3>

                <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 space-y-1">
                  <p>
                    <strong>Serving Timings:</strong> {ev.annadanamDetails?.timings || `${ev.startTime} - ${ev.endTime}`}
                  </p>
                  <p>
                    <strong>Prasadam Menu:</strong> {ev.annadanamDetails?.foodInfo || 'Traditional Annaprasadam'}
                  </p>
                </div>

                <div className="text-xs text-stone-600 space-y-1">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" /> {formatDisplayDate(ev.date)}
                  </p>
                  <p className="flex items-start gap-1.5 break-words">
                    <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
                    <span>
                      {ev.location}, {ev.village}, {ev.district}
                    </span>
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#FCF9F2] border-t border-stone-200 flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectEvent(ev)}
                  className="px-3.5 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold"
                >
                  {t.viewDetails}
                </button>
                <button
                  onClick={() => onGetDirections(ev)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 text-[#0D3B2E] border border-emerald-200 text-xs font-bold flex items-center gap-1"
                >
                  <Navigation className="w-3.5 h-3.5" /> {t.getDirections}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DevotionalProgramsSection({ events, onSelectEvent, onGetDirections, t }) {
  const [programFilter, setProgramFilter] = useState('all');
  const programEvents = events.filter((e) => Boolean(e.hasProgram));

  const filteredPrograms = programEvents.filter((ev) => {
    if (programFilter === 'all') return true;
    const combined = `${ev.programDetails?.type || ''} ${ev.category || ''} ${ev.title || ''}`.toLowerCase();
    return combined.includes(programFilter.toLowerCase());
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-gradient-to-r from-[#0D3B2E] via-[#134E3D] to-[#0D3B2E] text-[#FCF9F2] rounded-3xl p-6 border-2 border-[#C89B3C]/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#E5B95C]/20 border border-[#E5B95C]/50 text-[#F6E2B3] text-xs font-extrabold">
            Bhajans, Padi Pooja & Satsang
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#F6E2B3] mt-2">
            {t.programsSectionTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#D7E6DF] mt-1">{t.programsSectionSub}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Programs' },
            { id: 'Bhajan', label: 'Ayyappa Bhajans' },
            { id: 'Padi Pooja', label: 'Padi Pooja' },
            { id: 'Harivarasanam', label: 'Harivarasanam' },
            { id: 'Singing', label: 'Devotional Singing' }
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setProgramFilter(pill.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                programFilter === pill.id
                  ? 'bg-[#E5B95C] text-[#0D3B2E] border-[#E5B95C]'
                  : 'bg-white/10 text-[#FCF9F2] border-white/20 hover:bg-white/20'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {filteredPrograms.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-stone-200 text-center">
          <p className="font-serif font-bold text-[#0D3B2E]">No devotional programs match this filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPrograms.map((ev) => (
            <div
              key={ev.id}
              className="bg-white rounded-3xl border border-emerald-300/70 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
            >
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-xs font-extrabold flex items-center gap-1">
                    <Music className="w-3.5 h-3.5 text-emerald-700" />
                    {ev.programDetails?.type || 'Devotional Program'}
                  </span>
                  <span className="text-xs font-bold text-[#0D3B2E]">{ev.deity}</span>
                </div>

                <h3
                  onClick={() => onSelectEvent(ev)}
                  className="font-serif font-bold text-lg text-[#0D3B2E] cursor-pointer hover:text-[#9E7322]"
                >
                  {ev.title}
                </h3>

                <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950">
                  <strong>Schedule:</strong>{' '}
                  {ev.programDetails?.schedule || `${ev.startTime} - ${ev.endTime} Devotional Program`}
                </div>

                <div className="text-xs text-stone-600 space-y-1">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" /> {formatDisplayDate(ev.date)} • {ev.startTime}
                  </p>
                  <p className="flex items-start gap-1.5 break-words">
                    <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
                    <span>
                      {ev.location}, {ev.village}, {ev.district}
                    </span>
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#FCF9F2] border-t border-stone-200 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectEvent(ev)}
                  className="px-3.5 py-2 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold"
                >
                  {t.viewDetails}
                </button>
                <button
                  type="button"
                  onClick={() => onGetDirections(ev)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 text-[#0D3B2E] border border-emerald-200 text-xs font-bold flex items-center gap-1"
                >
                  <Navigation className="w-3.5 h-3.5" /> {t.getDirections}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 16. MAIN SWAMY SARANAM APPLICATION
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persistent Pooja Events Feed
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('swamy_saranam_events_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial events
    }
    return INITIAL_EVENTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('swamy_saranam_events_v4', JSON.stringify(events));
    } catch {
      // Ignore storage quota errors
    }
  }, [events]);

  // Persistent Registered Accounts Directory (survives logout/login)
  const [accounts, setAccounts] = useState(() => {
    try {
      const savedAccounts = localStorage.getItem('swamy_saranam_accounts_v1');
      if (savedAccounts) {
        const parsed = JSON.parse(savedAccounts);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to empty array
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('swamy_saranam_accounts_v1', JSON.stringify(accounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [accounts]);

  // Persistent Auth Session State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const u = localStorage.getItem('swamy_saranam_user_v3');
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('swamy_saranam_user_v3', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('swamy_saranam_user_v3');
      }
    } catch {
      // Ignore storage error
    }
  }, [currentUser]);

  // Per-user Saved / Interested / Going Preferences (preserved across logout & login)
  const [userPrefsById, setUserPrefsById] = useState(() => {
    try {
      const raw = localStorage.getItem('swamy_saranam_user_prefs_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('swamy_saranam_user_prefs_v1', JSON.stringify(userPrefsById));
    } catch {
      // Ignore storage error
    }
  }, [userPrefsById]);

  const activeUserPrefs = currentUser
    ? userPrefsById[currentUser.id] || { interestedIds: [], goingIds: [], savedIds: [] }
    : { interestedIds: [], goingIds: [], savedIds: [] };

  const interestedIds = activeUserPrefs.interestedIds || [];
  const goingIds = activeUserPrefs.goingIds || [];
  const savedIds = activeUserPrefs.savedIds || [];

  const updateActiveUserPrefs = (updater) => {
    if (!currentUser) return;
    setUserPrefsById((prev) => {
      const current = prev[currentUser.id] || { interestedIds: [], goingIds: [], savedIds: [] };
      return {
        ...prev,
        [currentUser.id]: updater(current)
      };
    });
  };

  const [reportedEvents, setReportedEvents] = useState([]);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [notifOpen, setNotifOpen] = useState(false);

  // Filters & Views
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeity, setSelectedDeity] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [feedTab, setFeedTab] = useState('foryou'); // 'foryou' | 'latest' | 'nearby' | 'upcoming' | 'past'
  const [sortBy, setSortBy] = useState('upcoming'); // 'upcoming' | 'recent' | 'nearest'
  const [posterLayout, setPosterLayout] = useState('grid'); // 'grid' | 'carousel'
  const [eventViewMode, setEventViewMode] = useState('card'); // 'card' | 'list'

  // Nearby Location State (Private to visitor)
  const [userLocation, setUserLocation] = useState(null);
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationPermissionDenied, setLocationPermissionDenied] = useState(false);
  const [radiusKm, setRadiusKm] = useState(0);
  const [nearbyFallbackSearch, setNearbyFallbackSearch] = useState('');

  // Active Modals
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [shareEvent, setShareEvent] = useState(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  // Toast Banner
  const [toast, setToast] = useState(null);
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  // Deep-link support (?pooja=<id>) on initial load
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const poojaId = params.get('pooja');
    if (poojaId) {
      const found = events.find((e) => e.id === poojaId);
      if (found) {
        setSelectedEvent(found);
      }
    }
  }, []);

  const handleOpenEventDetails = (ev) => {
    setSelectedEvent(ev);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('pooja', ev.id);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleCloseEventDetails = () => {
    setSelectedEvent(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('pooja');
      window.history.replaceState({}, '', url.toString());
    }
  };

  // Enrich events with live distance from visitor location
  const enrichedEvents = useMemo(() => {
    return events.map((ev) => {
      const computedDistanceKm =
        userLocation && typeof ev.lat === 'number' && typeof ev.lng === 'number'
          ? calculateDistanceKm(userLocation.lat, userLocation.lng, ev.lat, ev.lng)
          : null;
      return {
        ...ev,
        computedDistanceKm
      };
    });
  }, [events, userLocation]);

  // Latest Uploaded Invitation Posters First
  const latestPosterEvents = useMemo(() => {
    return [...enrichedEvents].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }, [enrichedEvents]);

  // Available States for Dropdown
  const availableStates = useMemo(() => {
    const s = new Set(events.map((e) => e.state).filter(Boolean));
    return Array.from(s);
  }, [events]);

  // Filtered & Sorted Upcoming / Community Events
  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedEvents
      .filter((ev) => {
        const effective = getEffectiveStatus(ev);
        if (feedTab === 'past' && effective !== 'Completed') return false;
        if (feedTab === 'upcoming' && effective === 'Completed') return false;
        if (selectedDeity !== 'all' && ev.deity !== selectedDeity) return false;
        if (selectedState !== 'all' && ev.state !== selectedState) return false;
        if (selectedMonth !== 'all' && (!ev.date || !ev.date.startsWith(selectedMonth))) return false;
        if (q) {
          const hay = [
            ev.title,
            ev.deity,
            ev.category,
            ev.description,
            ev.location,
            ev.village,
            ev.district,
            ev.state,
            ev.pinCode
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'recent' || feedTab === 'latest') {
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        }
        if (sortBy === 'nearest' || feedTab === 'nearby') {
          const dA = typeof a.computedDistanceKm === 'number' ? a.computedDistanceKm : a.distanceKm ?? 9999;
          const dB = typeof b.computedDistanceKm === 'number' ? b.computedDistanceKm : b.distanceKm ?? 9999;
          return dA - dB;
        }
        return (a.date || '').localeCompare(b.date || '');
      });
  }, [enrichedEvents, searchQuery, selectedDeity, selectedState, selectedMonth, feedTab, sortBy]);

  // Nearby Events Filtered by Radius & Fallback Search
  const nearbyFilteredEvents = useMemo(() => {
    const fq = nearbyFallbackSearch.trim().toLowerCase();
    return enrichedEvents
      .filter((ev) => {
        if (fq) {
          const hay = [ev.village, ev.district, ev.state, ev.pinCode, ev.location, ev.title]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          if (!hay.includes(fq)) return false;
        }
        if (radiusKm > 0 && typeof ev.computedDistanceKm === 'number') {
          return ev.computedDistanceKm <= radiusKm;
        }
        return true;
      })
      .sort((a, b) => {
        const dA = typeof a.computedDistanceKm === 'number' ? a.computedDistanceKm : a.distanceKm ?? 9999;
        const dB = typeof b.computedDistanceKm === 'number' ? b.computedDistanceKm : b.distanceKm ?? 9999;
        return dA - dB;
      });
  }, [enrichedEvents, radiusKm, nearbyFallbackSearch]);

  // GPS Nearby Request
  const handleRequestNearby = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationPermissionDenied(true);
      triggerToast('Geolocation is not supported in this browser.', 'info');
      return;
    }
    setDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6))
        });
        setLocationPermissionDenied(false);
        setDetectingLocation(false);
        setActiveNav('nearby');
        triggerToast('Nearby poojas & Annadanam events sorted by distance!');
      },
      () => {
        setDetectingLocation(false);
        setLocationPermissionDenied(true);
        triggerToast('Location permission declined. Use city, district, or PIN filter below.', 'info');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Participation Actions
  const requireAuth = (preferredMode = 'login') => {
    if (!currentUser) {
      setAuthInitialMode(preferredMode);
      setAuthModalOpen(true);
      triggerToast('Please login or create an account to continue.', 'info');
      return false;
    }
    return true;
  };

  const handleToggleInterested = (eventId) => {
    if (!requireAuth()) return;
    const already = interestedIds.includes(eventId);
    updateActiveUserPrefs((prefs) => ({
      ...prefs,
      interestedIds: already
        ? prefs.interestedIds.filter((id) => id !== eventId)
        : [...prefs.interestedIds, eventId]
    }));
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId
          ? { ...ev, interestedCount: Math.max(0, (ev.interestedCount || 0) + (already ? -1 : 1)) }
          : ev
      )
    );
  };

  const handleToggleGoing = (eventId) => {
    if (!requireAuth()) return;
    const already = goingIds.includes(eventId);
    updateActiveUserPrefs((prefs) => ({
      ...prefs,
      goingIds: already
        ? prefs.goingIds.filter((id) => id !== eventId)
        : [...prefs.goingIds, eventId]
    }));
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId
          ? { ...ev, goingCount: Math.max(0, (ev.goingCount || 0) + (already ? -1 : 1)) }
          : ev
      )
    );
  };

  const handleToggleSave = (eventId) => {
    if (!requireAuth()) return;
    const already = savedIds.includes(eventId);
    updateActiveUserPrefs((prefs) => ({
      ...prefs,
      savedIds: already
        ? prefs.savedIds.filter((id) => id !== eventId)
        : [...prefs.savedIds, eventId]
    }));
    triggerToast(already ? 'Removed from saved events.' : 'Saved to your profile!');
  };

  // Create or Update Pooja Post
  const handleSavePoojaPost = (formData) => {
    if (!currentUser) return;
    if (editingEvent) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === editingEvent.id && (ev.organizerId === currentUser.id || currentUser.role === 'admin')
            ? { ...ev, ...formData }
            : ev
        )
      );
      setEditingEvent(null);
      setCreateModalOpen(false);
      triggerToast('Pooja invitation updated across Swamy Saranam!');
    } else {
      const newEvent = {
        ...formData,
        id: `ev-${Date.now()}`,
        distanceKm: 1.5,
        featured: false,
        organizerId: currentUser.id,
        organizerName: currentUser.fullName,
        organizerPhone: currentUser.phone,
        interestedCount: 1,
        goingCount: 1,
        createdAt: new Date().toISOString()
      };
      setEvents((prev) => [newEvent, ...prev]);
      setCreateModalOpen(false);
      setActiveNav('home');
      triggerToast('Swamy Saranam! Your pooja invitation is now live on the homepage.');
    }
  };

  // Delete Pooja Post (Strict Ownership Verification & Full Cleanup)
  const handleDeleteEvent = (eventId) => {
    if (!currentUser) {
      triggerToast('Authentication required to delete a post.', 'info');
      return;
    }
    const target = events.find((e) => e.id === eventId);
    if (!target) return;

    const isOwner = target.organizerId === currentUser.id;
    const isAdmin = currentUser.role === 'admin';
    if (!isOwner && !isAdmin) {
      triggerToast('Permission denied: You can only delete your own pooja posts.', 'info');
      return;
    }

    setEvents((prev) => prev.filter((e) => e.id !== eventId));
    setUserPrefsById((prev) => {
      const next = {};
      for (const [uid, prefs] of Object.entries(prev)) {
        next[uid] = {
          interestedIds: (prefs.interestedIds || []).filter((id) => id !== eventId),
          goingIds: (prefs.goingIds || []).filter((id) => id !== eventId),
          savedIds: (prefs.savedIds || []).filter((id) => id !== eventId)
        };
      }
      return next;
    });
    setReportedEvents((prev) => prev.filter((r) => r.eventId !== eventId));

    if (selectedEvent?.id === eventId) {
      handleCloseEventDetails();
    }
    if (shareEvent?.id === eventId) {
      setShareEvent(null);
    }
    triggerToast('Pooja post permanently deleted.');
  };

  const handleReportEvent = (eventId) => {
    setReportedEvents((prev) => {
      const existing = prev.find((r) => r.eventId === eventId);
      if (existing) {
        return prev.map((r) => (r.eventId === eventId ? { ...r, count: r.count + 1 } : r));
      }
      return [...prev, { eventId, count: 1 }];
    });
    triggerToast('Thank you. This post has been flagged for admin review.', 'info');
  };

  const handleSendOrganizerUpdate = (eventId, message) => {
    if (!message.trim()) return;
    const target = events.find((e) => e.id === eventId);
    if (!target) return;
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Update: ${target.title}`,
        message: message.trim(),
        time: 'Just now',
        unread: true
      },
      ...prev
    ]);
    triggerToast('Update sent to interested devotees!');
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-[#FCF9F2] text-[#1F2421] flex flex-col">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[70] max-w-sm bg-[#0D3B2E] text-[#F6E2B3] px-4 py-3 rounded-2xl border border-[#E5B95C] shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
          <Sparkles className="w-4 h-4 text-[#E5B95C] shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Top Sacred Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0D3B2E] text-[#FCF9F2] border-b-2 border-[#C89B3C]/60 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <button
            onClick={() => setActiveNav('home')}
            className="text-left focus:outline-none"
          >
            <SwamySaranamLogo size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {[
              { id: 'home', label: t.navHome },
              { id: 'nearby', label: t.navNearby },
              { id: 'annadanam', label: t.navAnnadanam },
              { id: 'programs', label: t.navPrograms },
              { id: 'organizer', label: t.navOrganizer }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeNav === item.id
                    ? 'bg-[#E5B95C] text-[#0D3B2E]'
                    : 'text-[#FCF9F2]/90 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              onClick={() => setLang((prev) => (prev === 'en' ? 'te' : 'en'))}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-[#E5B95C]/40 text-xs font-bold text-[#F6E2B3]"
              title="Switch Language (English / తెలుగు)"
            >
              {lang === 'en' ? 'తెలుగు' : 'English'}
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                }}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#F6E2B3] relative"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-[#0D3B2E] text-[10px] font-extrabold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white text-[#1F2421] rounded-2xl shadow-2xl border border-[#C89B3C]/50 overflow-hidden z-50">
                  <div className="bg-[#0D3B2E] text-[#F6E2B3] px-4 py-2.5 flex items-center justify-between text-xs font-bold">
                    <span>Devotional Notifications</span>
                    <button onClick={() => setNotifOpen(false)}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-stone-100">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-3 text-xs space-y-1">
                        <p className="font-bold text-[#0D3B2E]">{n.title}</p>
                        <p className="text-stone-600">{n.message}</p>
                        <p className="text-[10px] text-stone-400">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Post Pooja Button */}
            <button
              onClick={() => {
                if (!requireAuth()) return;
                setEditingEvent(null);
                setCreateModalOpen(true);
              }}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#E5B95C] to-[#C89B3C] text-[#0D3B2E] text-xs font-extrabold shadow hover:brightness-105 transition"
            >
              <PlusCircle className="w-4 h-4" /> {t.postPooja}
            </button>

            {/* Login / User Profile */}
            {currentUser ? (
              <button
                onClick={() => setProfileModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-[#E5B95C]/50 text-xs font-bold text-[#F6E2B3]"
              >
                <User className="w-4 h-4 text-[#E5B95C]" />
                <span className="hidden md:inline max-w-[100px] truncate">{currentUser.fullName}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setAuthInitialMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-[#E5B95C]/50 text-xs font-bold text-[#F6E2B3]"
                >
                  {t.login}
                </button>
                <button
                  onClick={() => {
                    setAuthInitialMode('register');
                    setAuthModalOpen(true);
                  }}
                  className="hidden sm:inline-flex px-3 py-2 rounded-xl bg-[#FCF9F2] hover:bg-amber-50 text-[#0D3B2E] text-xs font-extrabold shadow-xs"
                >
                  {t.register}
                </button>
              </div>
            )}

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl bg-white/10 text-[#F6E2B3]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#092920] border-t border-[#C89B3C]/30 px-4 py-3 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'home', label: t.navHome },
                { id: 'nearby', label: t.navNearby },
                { id: 'annadanam', label: t.navAnnadanam },
                { id: 'programs', label: t.navPrograms },
                { id: 'organizer', label: t.navOrganizer },
                { id: 'admin', label: t.navAdmin }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold text-left ${
                    activeNav === item.id
                      ? 'bg-[#E5B95C] text-[#0D3B2E]'
                      : 'bg-white/5 text-[#FCF9F2]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (!requireAuth()) return;
                setEditingEvent(null);
                setCreateModalOpen(true);
              }}
              className="w-full py-2.5 rounded-xl bg-[#E5B95C] text-[#0D3B2E] text-xs font-extrabold flex items-center justify-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> {t.postPooja}
            </button>
            {!currentUser && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthInitialMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="py-2 rounded-xl bg-white/15 border border-[#E5B95C]/50 text-[#F6E2B3] text-xs font-bold"
                >
                  {t.login}
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthInitialMode('register');
                    setAuthModalOpen(true);
                  }}
                  className="py-2 rounded-xl bg-[#FCF9F2] text-[#0D3B2E] text-xs font-extrabold"
                >
                  {t.register}
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeNav === 'nearby' && (
          <NearbyEventsSection
            events={nearbyFilteredEvents}
            userLocation={userLocation}
            onRequestNearby={handleRequestNearby}
            detectingLocation={detectingLocation}
            locationPermissionDenied={locationPermissionDenied}
            radiusKm={radiusKm}
            setRadiusKm={setRadiusKm}
            fallbackSearch={nearbyFallbackSearch}
            setFallbackSearch={setNearbyFallbackSearch}
            onSelectEvent={handleOpenEventDetails}
            onGetDirections={(ev) => openGoogleMapsDirections(ev, userLocation)}
            t={t}
          />
        )}

        {activeNav === 'annadanam' && (
          <AnnadanamSection
            events={enrichedEvents}
            onSelectEvent={handleOpenEventDetails}
            onGetDirections={(ev) => openGoogleMapsDirections(ev, userLocation)}
            t={t}
          />
        )}

        {activeNav === 'programs' && (
          <DevotionalProgramsSection
            events={enrichedEvents}
            onSelectEvent={handleOpenEventDetails}
            onGetDirections={(ev) => openGoogleMapsDirections(ev, userLocation)}
            t={t}
          />
        )}

        {activeNav === 'organizer' && (
          <OrganizerDashboardView
            user={currentUser}
            events={enrichedEvents}
            onEditEvent={(ev) => {
              setEditingEvent(ev);
              setCreateModalOpen(true);
            }}
            onDeleteEvent={handleDeleteEvent}
            onCreateNew={() => {
              if (!requireAuth()) return;
              setEditingEvent(null);
              setCreateModalOpen(true);
            }}
            onSendUpdate={handleSendOrganizerUpdate}
          />
        )}

        {activeNav === 'admin' && (
          <AdminDashboardView
            events={enrichedEvents}
            reportedEvents={reportedEvents}
            onToggleFeatured={(id) =>
              setEvents((prev) =>
                prev.map((e) => (e.id === id ? { ...e, featured: !e.featured } : e))
              )
            }
            onAdminDeleteEvent={handleDeleteEvent}
            onClearReport={(eventId) =>
              setReportedEvents((prev) => prev.filter((r) => r.eventId !== eventId))
            }
            onBroadcastAnnouncement={(msg) => {
              setNotifications((prev) => [
                {
                  id: `notif-${Date.now()}`,
                  title: 'Swamy Saranam Announcement',
                  message: msg,
                  time: 'Just now',
                  unread: true
                },
                ...prev
              ]);
              triggerToast('Community announcement published!');
            }}
          />
        )}

        {activeNav === 'home' && (
          <div>
            {/* 1. Sacred Hero Banner & Search */}
            <section className="bg-gradient-to-b from-[#0D3B2E] via-[#124939] to-[#092920] text-[#FCF9F2] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b-4 border-[#C89B3C]">
              <div className="max-w-5xl mx-auto text-center space-y-5">
                <span className="inline-block px-4 py-1 rounded-full bg-[#E5B95C]/15 border border-[#E5B95C]/50 text-[#F6E2B3] text-xs font-bold tracking-wide">
                  {t.heroBadge}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#F6E2B3] leading-tight">
                  {t.heroTitle}
                </h1>
                <p className="text-xs sm:text-base text-[#D7E6DF] max-w-3xl mx-auto leading-relaxed">
                  {t.heroSubtitle}
                </p>

                {/* Main Search Bar */}
                <div className="max-w-3xl mx-auto bg-white rounded-2xl p-2 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex items-center gap-2.5 flex-1 px-3 py-1.5">
                    <Search className="w-5 h-5 text-[#C89B3C] shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="w-full text-xs sm:text-sm text-[#1F2421] bg-transparent focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="text-stone-400 hover:text-stone-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={handleRequestNearby}
                    className="px-4 py-2.5 rounded-xl bg-[#0D3B2E] text-[#F6E2B3] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#145240] transition shrink-0"
                  >
                    <Crosshair className="w-4 h-4 text-[#E5B95C]" /> {t.findNearMe}
                  </button>
                </div>

                {/* Deity Filter Ribbon */}
                <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 pt-1">
                  {DEITY_CATEGORIES.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDeity(d.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold border whitespace-nowrap transition flex items-center gap-1.5 ${
                        selectedDeity === d.id
                          ? 'bg-[#E5B95C] text-[#0D3B2E] border-[#E5B95C] shadow'
                          : 'bg-white/10 text-[#FCF9F2] border-white/20 hover:bg-white/20'
                      }`}
                    >
                      <span>{d.symbol}</span>
                      <span>{lang === 'te' ? d.nameTe : d.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. Filter Bar */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7">
              <div className="bg-white rounded-2xl p-4 border border-[#C89B3C]/35 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'foryou', label: t.feedForYou },
                    { id: 'latest', label: t.feedLatest },
                    { id: 'nearby', label: t.feedNearby },
                    { id: 'upcoming', label: t.feedUpcoming },
                    { id: 'past', label: t.feedPast }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setFeedTab(tab.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        feedTab === tab.id
                          ? 'bg-[#0D3B2E] text-[#F6E2B3]'
                          : 'bg-[#FCF9F2] text-stone-700 hover:border-[#C89B3C] border border-stone-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs font-semibold text-[#0D3B2E]"
                  >
                    <option value="all">{t.allStates}</option>
                    {availableStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs font-semibold text-[#0D3B2E]"
                  >
                    <option value="all">{t.allMonths}</option>
                    <option value="2026-12">December 2026</option>
                    <option value="2027-01">January 2027</option>
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-[#FCF9F2] border border-stone-300 text-xs font-semibold text-[#0D3B2E]"
                  >
                    <option value="upcoming">{t.sortUpcoming}</option>
                    <option value="recent">{t.sortRecent}</option>
                    <option value="nearest">{t.sortNearest}</option>
                  </select>
                </div>
              </div>
            </section>

            {/* 3. LATEST POOJA INVITATION POSTERS FIRST */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="px-3 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[11px] font-bold">
                    Sacred Invitation Gallery
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0D3B2E] mt-1">
                    {t.latestPostersTitle}
                  </h2>
                  <p className="text-xs text-stone-600">{t.latestPostersSubtitle}</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl bg-white p-1 border border-stone-200">
                    <button
                      onClick={() => setPosterLayout('grid')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${
                        posterLayout === 'grid'
                          ? 'bg-[#0D3B2E] text-[#F6E2B3]'
                          : 'text-stone-600'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" /> Grid
                    </button>
                    <button
                      onClick={() => setPosterLayout('carousel')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${
                        posterLayout === 'carousel'
                          ? 'bg-[#0D3B2E] text-[#F6E2B3]'
                          : 'text-stone-600'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" /> Carousel
                    </button>
                  </div>
                </div>
              </div>

              {posterLayout === 'carousel' ? (
                <div className="flex gap-4 overflow-x-auto pb-3 snap-x">
                  {latestPosterEvents.map((ev) => (
                    <div key={ev.id} className="min-w-[270px] sm:min-w-[300px] max-w-[310px] snap-start shrink-0">
                      <InvitationPosterCard
                        event={ev}
                        onOpenDetails={() => handleOpenEventDetails(ev)}
                        onGetDirections={() => openGoogleMapsDirections(ev, userLocation)}
                        t={t}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {latestPosterEvents.map((ev) => (
                    <InvitationPosterCard
                      key={ev.id}
                      event={ev}
                      onOpenDetails={() => handleOpenEventDetails(ev)}
                      onGetDirections={() => openGoogleMapsDirections(ev, userLocation)}
                      t={t}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 4. UPCOMING DEVOTIONAL EVENTS BELOW */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0D3B2E]">
                    {t.upcomingEventsTitle} ({filteredEvents.length})
                  </h2>
                  <p className="text-xs text-stone-600">
                    Complete pooja timings, Annadanam details, devotional programs & directions
                  </p>
                </div>

                <div className="inline-flex rounded-xl bg-white p-1 border border-stone-200 self-start">
                  <button
                    onClick={() => setEventViewMode('card')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${
                      eventViewMode === 'card'
                        ? 'bg-[#0D3B2E] text-[#F6E2B3]'
                        : 'text-stone-600'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" /> Card View
                  </button>
                  <button
                    onClick={() => setEventViewMode('list')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${
                      eventViewMode === 'list'
                        ? 'bg-[#0D3B2E] text-[#F6E2B3]'
                        : 'text-stone-600'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" /> List View
                  </button>
                </div>
              </div>

              {filteredEvents.length === 0 ? (
                <div className="bg-white rounded-3xl p-10 border border-[#C89B3C]/40 text-center space-y-2">
                  <p className="font-serif font-bold text-lg text-[#0D3B2E]">
                    No devotional events match your current filters
                  </p>
                  <p className="text-xs text-stone-500">
                    Try clearing the search query or selecting "All Deities" and "All States".
                  </p>
                </div>
              ) : eventViewMode === 'list' ? (
                <div className="space-y-3">
                  {filteredEvents.map((ev) => (
                    <EventCard
                      key={ev.id}
                      event={ev}
                      lang={lang}
                      t={t}
                      viewMode="list"
                      isInterested={interestedIds.includes(ev.id)}
                      isGoing={goingIds.includes(ev.id)}
                      isSaved={savedIds.includes(ev.id)}
                      onToggleInterested={() => handleToggleInterested(ev.id)}
                      onToggleGoing={() => handleToggleGoing(ev.id)}
                      onToggleSave={() => handleToggleSave(ev.id)}
                      onShare={() => setShareEvent(ev)}
                      onOpenDetails={() => handleOpenEventDetails(ev)}
                      onGetDirections={() => openGoogleMapsDirections(ev, userLocation)}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredEvents.map((ev) => (
                    <EventCard
                      key={ev.id}
                      event={ev}
                      lang={lang}
                      t={t}
                      viewMode="card"
                      isInterested={interestedIds.includes(ev.id)}
                      isGoing={goingIds.includes(ev.id)}
                      isSaved={savedIds.includes(ev.id)}
                      onToggleInterested={() => handleToggleInterested(ev.id)}
                      onToggleGoing={() => handleToggleGoing(ev.id)}
                      onToggleSave={() => handleToggleSave(ev.id)}
                      onShare={() => setShareEvent(ev)}
                      onOpenDetails={() => handleOpenEventDetails(ev)}
                      onGetDirections={() => openGoogleMapsDirections(ev, userLocation)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 5. ANNADANAM SPOTLIGHT SECTION */}
            <section className="pt-8">
              <AnnadanamSection
                events={enrichedEvents}
                onSelectEvent={handleOpenEventDetails}
                onGetDirections={(ev) => openGoogleMapsDirections(ev, userLocation)}
                t={t}
              />
            </section>

            {/* 6. DEVOTIONAL PROGRAMS SPOTLIGHT SECTION */}
            <section className="pb-12">
              <DevotionalProgramsSection
                events={enrichedEvents}
                onSelectEvent={handleOpenEventDetails}
                onGetDirections={(ev) => openGoogleMapsDirections(ev, userLocation)}
                t={t}
              />
            </section>
          </div>
        )}
      </main>

      {/* Sacred Footer */}
      <footer className="bg-[#092920] text-[#D7E6DF] border-t-2 border-[#C89B3C]/60 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <SwamySaranamLogo size="sm" />
            <p className="text-xs text-[#C8D8D1] max-w-md">{t.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#F6E2B3]">
            <button onClick={() => setActiveNav('home')} className="hover:underline">
              {t.navHome}
            </button>
            <button onClick={() => setActiveNav('nearby')} className="hover:underline">
              {t.navNearby}
            </button>
            <button onClick={() => setActiveNav('annadanam')} className="hover:underline">
              {t.navAnnadanam}
            </button>
            <button onClick={() => setActiveNav('programs')} className="hover:underline">
              {t.navPrograms}
            </button>
            <button onClick={() => setActiveNav('organizer')} className="hover:underline">
              {t.navOrganizer}
            </button>
            <button onClick={() => setActiveNav('admin')} className="hover:underline text-[#E5B95C]">
              {t.navAdmin}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedEvent && (
        <EventDetailModal
          event={
            enrichedEvents.find((e) => e.id === selectedEvent.id) || selectedEvent
          }
          t={t}
          isInterested={interestedIds.includes(selectedEvent.id)}
          isGoing={goingIds.includes(selectedEvent.id)}
          isSaved={savedIds.includes(selectedEvent.id)}
          onToggleInterested={() => handleToggleInterested(selectedEvent.id)}
          onToggleGoing={() => handleToggleGoing(selectedEvent.id)}
          onToggleSave={() => handleToggleSave(selectedEvent.id)}
          onShare={() => setShareEvent(selectedEvent)}
          onReport={() => handleReportEvent(selectedEvent.id)}
          onGetDirections={() => openGoogleMapsDirections(selectedEvent, userLocation)}
          onClose={handleCloseEventDetails}
        />
      )}

      {shareEvent && (
        <ShareQRModal
          event={shareEvent}
          onClose={() => setShareEvent(null)}
          triggerToast={triggerToast}
        />
      )}

      {createModalOpen && (
        <CreatePoojaModal
          initialData={editingEvent}
          onClose={() => {
            setCreateModalOpen(false);
            setEditingEvent(null);
          }}
          onSubmit={handleSavePoojaPost}
          triggerToast={triggerToast}
        />
      )}

      {authModalOpen && (
        <AuthModal
          initialMode={authInitialMode}
          accounts={accounts}
          onClose={() => setAuthModalOpen(false)}
          onRegisterAccount={(newAccount) => {
            setAccounts((prev) => {
              const norm = normalizePhoneNumber(newAccount.phone);
              if (norm && prev.some((a) => normalizePhoneNumber(a.phone) === norm)) {
                return prev;
              }
              return [...prev, newAccount];
            });
          }}
          onResetPassword={(accountId, newPasswordHash, newSalt) => {
            setAccounts((prev) =>
              prev.map((acc) =>
                acc.id === accountId
                  ? { ...acc, passwordHash: newPasswordHash, salt: newSalt }
                  : acc
              )
            );
          }}
          onLoginSuccess={(userData) => {
            setCurrentUser(userData);
            setAuthModalOpen(false);
            triggerToast(`Swamy Saranam, ${userData.fullName}!`);
          }}
          triggerToast={triggerToast}
        />
      )}

      {profileModalOpen && currentUser && (
        <ProfileModal
          user={currentUser}
          setUser={setCurrentUser}
          onUpdateAccountProfile={(updatedProfile) => {
            setAccounts((prev) =>
              prev.map((acc) =>
                acc.id === updatedProfile.id
                  ? {
                      ...acc,
                      fullName: updatedProfile.fullName,
                      city: updatedProfile.city,
                      district: updatedProfile.district,
                      state: updatedProfile.state,
                      hidePhone: updatedProfile.hidePhone
                    }
                  : acc
              )
            );
            triggerToast('Profile details saved!');
          }}
          events={enrichedEvents}
          savedIds={savedIds}
          goingIds={goingIds}
          interestedIds={interestedIds}
          onClose={() => setProfileModalOpen(false)}
          onSelectEvent={handleOpenEventDetails}
          onEditEvent={(ev) => {
            setEditingEvent(ev);
            setCreateModalOpen(true);
          }}
          onDeleteEvent={handleDeleteEvent}
          onCreateNew={() => {
            setEditingEvent(null);
            setCreateModalOpen(true);
          }}
          onLogout={() => {
            setCurrentUser(null);
            setProfileModalOpen(false);
            triggerToast('Signed out safely.', 'info');
          }}
        />
      )}
    </div>
  );
}