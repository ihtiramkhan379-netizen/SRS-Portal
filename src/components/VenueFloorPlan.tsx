import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, MapPin, Navigation, Info, Compass, CheckCircle, Home, Calendar, Users, Award } from 'lucide-react';

interface RoomLocation {
  id: string;
  name: string;
  shortCode: string;
  category: string;
  activeTracks: string[];
  capacity: number;
  amenities: string[];
  status: 'Active' | 'Scheduled' | 'Break';
  floor: 'Central Ring' | 'Outer Campus';
  description: string;
  coordinates: { x: number; y: number; width: number; height: number };
  markerPos: { x: number; y: number };
}

const locations: RoomLocation[] = [
  {
    id: 'fida-auditorium',
    name: 'Fida Auditorium',
    shortCode: 'FA-MAIN',
    category: 'Keynotes & Presentations',
    activeTracks: [
      '08:00 AM - Welcome & Official Inauguration of ARD 26',
      '09:00 AM - First Round Of Abstract Presentation',
      '10:00 AM - Round Table Talk & Guest Speaker speech',
      '11:30 AM - Poster Competition + Second Round of Abstract Presentation',
      '01:00 PM - Kahoot Quiz and other interactive games',
      '02:00 PM - Dean\'s Speech, Closing and Award Distribution'
    ],
    capacity: 500,
    amenities: ['Professional acoustic system', 'On-stage grand presentation screen', 'Official SRS verification link', 'VIP delegate seating rows'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'The premium official auditorium of Gomal Medical College. Serves as the central staging hub for all primary ceremonies, guest lectures, competitive quiz events, and high-profile certificate distributions.',
    coordinates: { x: 58, y: 55, width: 14, height: 10 },
    markerPos: { x: 65, y: 60 }
  },
  {
    id: 'pathology-dme',
    name: 'Pathology & Department of Medical Education (DME)',
    shortCode: 'PATH-DME',
    category: 'Academic Block',
    activeTracks: ['Diagnostic histopathology displays', 'Medical education trial schedules'],
    capacity: 120,
    amenities: ['Specialist microscopy array', 'DME smartboard screens', 'Group academic conference desks'],
    status: 'Scheduled',
    floor: 'Central Ring',
    description: 'A key educational academic block on the southern arc of the central circle, dedicated to laboratory tissue inspection training, pathology assays, and student medical syllabus advancements.',
    coordinates: { x: 44, y: 44, width: 12, height: 9 },
    markerPos: { x: 50, y: 48.5 }
  },
  {
    id: 'anatomy',
    name: 'Anatomy Department',
    shortCode: 'ANAT-A',
    category: 'Academic Block',
    activeTracks: ['Digital histology slideshows', 'Skeletal and systemic human models'],
    capacity: 150,
    amenities: ['Plastinated organ exhibits', 'Osteology resource gallery', 'Medical dissection boards'],
    status: 'Scheduled',
    floor: 'Central Ring',
    description: 'Located at the absolute north apex of the central circular ring road, hosting physical human models, skeletal structures, histology slides, and basic clinical anatomy reviews.',
    coordinates: { x: 46, y: 27, width: 8, height: 6 },
    markerPos: { x: 50, y: 30 }
  },
  {
    id: 'physi-biochem',
    name: 'Physiology & Biochemistry Block',
    shortCode: 'PHYS-BIO',
    category: 'Academic Block',
    activeTracks: ['Molecular pathway guides', 'Clinical metabolic survey charts'],
    capacity: 145,
    amenities: ['Centrifuge and biochemistry mixers', 'Cardiovascular tracking desks', 'Interactive spectrophotometer boards'],
    status: 'Scheduled',
    floor: 'Central Ring',
    description: 'Positioned on the north-east arc of the inner loop. Conducts intensive investigations of normal organ functions, blood-chemistry analytics, enzymes, and metabolic medical science.',
    coordinates: { x: 53, y: 30, width: 11, height: 7 },
    markerPos: { x: 58.5, y: 33.5 }
  },
  {
    id: 'pharmacology',
    name: 'Pharmacology Wing',
    shortCode: 'PHARM-W',
    category: 'Academic Block',
    activeTracks: ['Pharmacokinetic diagnostic models', 'Medical therapeutics review logs'],
    capacity: 110,
    amenities: ['Specialized drug trials boards', 'Toxicity assay booths', 'Therapeutic modeling consoles'],
    status: 'Scheduled',
    floor: 'Central Ring',
    description: 'Focal wing at the north-west inner loop studying drug distribution pathways, receptory pharmacology, dosing systems, and progressive therapeutic outcomes.',
    coordinates: { x: 36, y: 30, width: 10, height: 7 },
    markerPos: { x: 41, y: 33.5 }
  },
  {
    id: 'comm-med-forensic',
    name: 'Community Medicine & Forensic Medicine',
    shortCode: 'CM-FM',
    category: 'Academic Block',
    activeTracks: ['Epidemiological health data records', 'Autopsy jurisprudence showcase'],
    capacity: 130,
    amenities: ['Public health display panels', 'Forensic toxicology exhibition kits', 'Jurisprudence text databases'],
    status: 'Scheduled',
    floor: 'Central Ring',
    description: 'Situated on the south-west arc of the inner ring. Centered on public healthcare initiatives, hygiene, disease mapping, preventive strategies, and specialized forensic jurisprudence instruction.',
    coordinates: { x: 33, y: 39, width: 11, height: 8 },
    markerPos: { x: 38.5, y: 43 }
  },
  {
    id: 'admin-block',
    name: 'Administration Block',
    shortCode: 'ADM-GMC',
    category: 'Administration',
    activeTracks: ['Dean Dr. Naseem Saba guidelines panel', 'Registration and thesis archive stand'],
    capacity: 80,
    amenities: ['Executive boardroom suites', 'Main digital server network racks', 'Guest routing couches'],
    status: 'Active',
    floor: 'Central Ring',
    description: 'Main administrative offices on the east arc of the ring. Hosts private chambers of Dean Prof. Dr. Naseem Saba and executive councils governing GMC research activities.',
    coordinates: { x: 54, y: 39, width: 9, height: 8 },
    markerPos: { x: 58.5, y: 43 }
  },
  {
    id: 'lecture-theater',
    name: 'Lecture Theater smart Amphitheater',
    shortCode: 'LT-THEAT',
    category: 'Academic Block',
    activeTracks: ['Invited clinical specialist guest speeches', 'Allied medical sciences talks'],
    capacity: 200,
    amenities: ['Tiered acoustic layout', 'Smart audio-visual boards', 'Presenter laser control pads'],
    status: 'Scheduled',
    floor: 'Outer Campus',
    description: 'Positioned outwards from the north-east loop. Designed for academic student lectures, smart symposium sessions, and high-capacity visual presentations.',
    coordinates: { x: 58, y: 19, width: 9, height: 7 },
    markerPos: { x: 62.5, y: 22.5 }
  },
  {
    id: 'dental-block',
    name: 'Dental Surgery Block',
    shortCode: 'DENT-S',
    category: 'Academic Block',
    activeTracks: ['Maxillofacial surgery research papers', 'Orthodontic training review boards'],
    capacity: 95,
    amenities: ['Orthodontic simulation chairs', 'Prosthetic casting stations', 'Oral radiology loops'],
    status: 'Scheduled',
    floor: 'Outer Campus',
    description: 'Adjacent to the восточным (east) circle boundary. Houses teaching dental clinics, prosthesis modeling wings, and academic oral diagnostics centers.',
    coordinates: { x: 68, y: 24, width: 6, height: 5 },
    markerPos: { x: 71, y: 26.5 }
  },
  {
    id: 'masjid-anwar',
    name: 'Masjid Anwar (Campus Mosque)',
    shortCode: 'MSJ-ANW',
    category: 'Campus Amenities',
    activeTracks: ['Congregational prayers', 'Aesthetic spiritual wellness break out'],
    capacity: 400,
    amenities: ['Stately dome hall with ambient light', 'Climate control carpet arrays', 'Advanced ablution facilities'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'The beautiful stately mosque on the eastern side of GMC. Provides a tranquil environment for daily prayers, meditation, and spiritual breaks.',
    coordinates: { x: 73, y: 31, width: 9, height: 8 },
    markerPos: { x: 77.5, y: 35 }
  },
  {
    id: 'library',
    name: 'Central Library & Research Archives',
    shortCode: 'LIB-GMC',
    category: 'Academic Block',
    activeTracks: ['Literature indexing helpline', 'Dissertation research databases'],
    capacity: 250,
    amenities: ['Quiet study cabins', 'Online search terminal desks', 'GMC chronological research collections'],
    status: 'Scheduled',
    floor: 'Outer Campus',
    description: 'A stately domed structure located on the mid-left outer ring map. Serves as a quiet sanctuary hosting extensive databases of journals for medical scholars.',
    coordinates: { x: 19, y: 40, width: 9, height: 8 },
    markerPos: { x: 23.5, y: 44 }
  },
  {
    id: 'cafeteria',
    name: 'Central Campus Cafeteria',
    shortCode: 'CAF-GMC',
    category: 'Campus Amenities',
    activeTracks: ['Official delegate high tea breaks', 'Delegate hot lunch buffet services'],
    capacity: 180,
    amenities: ['Specialized Peshawari chai bar', 'Spacious open verandas', 'Efficient multi-lane buffets'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'Positioned at the upper center, serving hot Peshawari teas, refreshments, and a nutritious buffet lunch for registered delegates of Gomal ARD 2026.',
    coordinates: { x: 44, y: 15, width: 8, height: 5 },
    markerPos: { x: 48, y: 17.5 }
  },
  {
    id: 'cricket-ground',
    name: 'Cricket and Football Ground',
    shortCode: 'GROUND',
    category: 'Outdoors & Sports',
    activeTracks: ['Post-session exercise & walk circles', 'Evening scholar social gatherings'],
    capacity: 1500,
    amenities: ['Standard athletic boundaries', 'Synthetic perimeter path loops', 'Shaded viewing pavilion benches'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'The massive sports turf at the outer upper-left quadrant of GMC. Perfect for deep breathing outdoor breaks, recreation, and fresh evening walk circles.',
    coordinates: { x: 12, y: 18, width: 17, height: 11 },
    markerPos: { x: 20.5, y: 23.5 }
  },
  {
    id: 'fatima-hostel',
    name: 'Fitima Jinnah Girls Hostel',
    shortCode: 'HSTL-FJ',
    category: 'Residential & Housing',
    activeTracks: ['Female scholar residential transit points'],
    capacity: 300,
    amenities: ['Quiet in-house reading lounge', 'Scenic secure security entryways', 'Waterfront courtyard views'],
    status: 'Break',
    floor: 'Outer Campus',
    description: 'Stately hostelry named after Fatima Jinnah. Sits along the beautiful southern riverfront providing safe boarding and research space for female student scholars.',
    coordinates: { x: 7, y: 34, width: 9, height: 7 },
    markerPos: { x: 11.5, y: 37.5 }
  },
  {
    id: 'avicenna-hostel',
    name: 'Avi Cena Boys Hostel',
    shortCode: 'HSTL-AV',
    category: 'Residential & Housing',
    activeTracks: ['Male undergraduate residential transits'],
    capacity: 350,
    amenities: ['Badminton inner courtyard', 'Hostel mess buffet', 'Common room medical projector'],
    status: 'Break',
    floor: 'Outer Campus',
    description: 'Primary boys residency block named after the ancient physician Ibn Sina. Set adjacent to the grand cricket field with serene environment views.',
    coordinates: { x: 28, y: 14, width: 8, height: 5 },
    markerPos: { x: 32, y: 16.5 }
  },
  {
    id: 'alrazi-hostel',
    name: 'Al Razi Postgraduate Hostel',
    shortCode: 'HSTL-AR',
    category: 'Residential & Housing',
    activeTracks: ['PG resident medical officer transits'],
    capacity: 200,
    amenities: ['Broadband academic ethernet nodes', 'Quiet Postgraduate study rooms', 'Climate managed facilities'],
    status: 'Break',
    floor: 'Outer Campus',
    description: 'Named in honor of physician Rhazes (Al-Razi). Offers excellent accommodations for resident training doctors, postgraduate scholars, and visiting specialists.',
    coordinates: { x: 37, y: 15, width: 6, height: 5 },
    markerPos: { x: 40, y: 17.5 }
  },
  {
    id: 'faculty-housing',
    name: 'Faculty Housing Colony',
    shortCode: 'COL-FAC',
    category: 'Residential & Housing',
    activeTracks: ['Senior GMC clinical professor coordination'],
    capacity: 150,
    amenities: ['Lush colony garden pathways', 'Integrated community security gates', 'Guest administrative waiting bays'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'Beautiful villas residential row at the topmost region of GMC. Hosts visiting guest deans, medical mentors, and families of GMC professors.',
    coordinates: { x: 41, y: 7, width: 14, height: 5 },
    markerPos: { x: 48, y: 9.5 }
  },
  {
    id: 'transport-block',
    name: 'Transport & Fleet Services Block',
    shortCode: 'TRN-BLK',
    category: 'Campus Services',
    activeTracks: ['Inter-university delegate shuttle loops', 'Emergency ambulance backup control'],
    capacity: 40,
    amenities: ['GPS transit trackers', 'Comfort dispatch administrative desks', 'Fast emergency standbby lanes'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'Administers campus logistics including delegate bus shuttles, chauffeur dispatch, and stand-by medical relief ambulances.',
    coordinates: { x: 34, y: 23, width: 7, height: 4 },
    markerPos: { x: 37.5, y: 25 }
  },
  {
    id: 'guest-house',
    name: 'VIP Guest House',
    shortCode: 'GH-VIP',
    category: 'Lodging & Boardroom',
    activeTracks: ['Executive keynote speakers briefings', 'Honorary jury reception lunch'],
    capacity: 55,
    amenities: ['Grand VIP reception suite', 'Private high-speed fiber channels', 'GMC driver standby park'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'Stately lodge near the river bridge. Offers lodging and conference boardrooms for executive advisors, honorary guests, and GMC annual patrons.',
    coordinates: { x: 44, y: 56, width: 9, height: 7 },
    markerPos: { x: 48.5, y: 59.5 }
  },
  {
    id: 'main-parking',
    name: 'Main Visitor Parking Arena',
    shortCode: 'PRK-MAIN',
    category: 'Campus Services',
    activeTracks: ['Delegate parking logging', 'Delegate coach arrival platforms'],
    capacity: 650,
    amenities: ['EV charging power points', 'Shuttle bus turnaround loops', 'Round-the-clock patrol checks'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'Spacious guest parking area conveniently located on the bottom right corner, immediately surrounding the magnificent Fida Auditorium.',
    coordinates: { x: 67, y: 67, width: 10, height: 8 },
    markerPos: { x: 72, y: 71 }
  },
  {
    id: 'tennis-court',
    name: 'Tennis Court',
    shortCode: 'TNS-CRT',
    category: 'Outdoors & Sports',
    activeTracks: ['Recreational student tennis tracks', 'Midday student focus breaks'],
    capacity: 60,
    amenities: ['Active performance floor padding', 'Bleachers spectator seating', 'racket equipment rentals'],
    status: 'Active',
    floor: 'Outer Campus',
    description: 'Outdoor standard tennis courts located between the central library and cricket fields, offering rapid physical refreshment for students and delegates alike.',
    coordinates: { x: 24, y: 32, width: 6, height: 4 },
    markerPos: { x: 27, y: 34 }
  }
];

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Academic Block':
      return { bg: 'bg-blue-500', text: 'text-blue-500', rgba: 'rgba(56, 189, 248, 1)', rgbBg: 'rgba(56, 189, 248, 0.08)' };
    case 'Keynotes & Presentations':
      return { bg: 'bg-amber-500', text: 'text-amber-500', rgba: 'rgba(245, 158, 11, 1)', rgbBg: 'rgba(245, 158, 11, 0.08)' };
    case 'Administration':
      return { bg: 'bg-indigo-500', text: 'text-indigo-500', rgba: 'rgba(99, 102, 241, 1)', rgbBg: 'rgba(99, 102, 241, 0.08)' };
    case 'Campus Amenities':
      return { bg: 'bg-emerald-500', text: 'text-emerald-500', rgba: 'rgba(16, 185, 129, 1)', rgbBg: 'rgba(16, 185, 129, 0.08)' };
    case 'Outdoors & Sports':
      return { bg: 'bg-lime-500', text: 'text-lime-500', rgba: 'rgba(132, 204, 22, 1)', rgbBg: 'rgba(132, 204, 22, 0.08)' };
    case 'Residential & Housing':
    case 'Lodging & Boardroom':
      return { bg: 'bg-purple-500', text: 'text-purple-500', rgba: 'rgba(168, 85, 247, 1)', rgbBg: 'rgba(168, 85, 247, 0.08)' };
    case 'Campus Services':
    default:
      return { bg: 'bg-slate-500', text: 'text-slate-500', rgba: 'rgba(148, 163, 184, 1)', rgbBg: 'rgba(148, 163, 184, 0.08)' };
  }
};

interface VenueFloorPlanProps {
  theme: 'deep' | 'light';
}

export default function VenueFloorPlan({ theme }: VenueFloorPlanProps) {
  const isLight = theme === 'light';
  const [selectedRoomId, setSelectedRoomId] = useState<string>('fida-auditorium');
  const [activeFloor, setActiveFloor] = useState<'Central Ring' | 'Outer Campus' | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectedRoom = locations.find((r) => r.id === selectedRoomId) || locations[0];

  const filteredLocations = locations.filter((loc) => {
    const matchesFloor = activeFloor === 'All' || loc.floor === activeFloor;
    const matchesQuery = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         loc.shortCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         loc.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFloor && matchesQuery;
  });

  return (
    <section id="venue" className="py-20 px-4 md:px-8 max-w-7xl mx-auto relative">
      {/* Visual Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-semibold tracking-wider uppercase mb-3 font-mono"
        >
          <Compass className="w-3.5 h-3.5 animate-spin-slow" /> Official Campus Map
        </motion.div>

        <h2
          className={`text-3xl md:text-5xl font-black font-display tracking-tight leading-none mb-4 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          GMC Campus Map
        </h2>

        <p
          className={`font-sans text-sm md:text-base leading-relaxed ${
            isLight ? 'text-slate-600' : 'text-slate-400'
          }`}
        >
          A beautiful digitalized model of Gomal Medical College’s prestigious official campus. All Annual Research Day 2026 academic talks, abstract presentations, high teas, and award distributions are centralized here. Click on any hotspot or structure to view its credentials and active tracks.
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left column (7 cols): Map SVG View */}
        <div id="gmc-digital-map" className={`col-span-1 lg:col-span-7 flex flex-col justify-between p-5 md:p-6 rounded-3xl border shadow-glass transition-colors duration-500 ${
          isLight ? 'bg-white/95 border-slate-200/80' : 'glass-panel border-white/5'
        }`}>
          <div>
            {/* Header controls inside the map card */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-dashed pb-4 mb-4 border-slate-200 dark:border-white/5">
              <div className="flex items-center gap-2">
                <Map className="w-5 h-5 text-orange-500" />
                <span className={`text-sm font-bold font-display ${isLight ? 'text-slate-800' : 'text-white'}`}>
                  Interactive Map Canvas
                </span>
              </div>

              {/* Floor/Zone Switcher Tabs */}
              <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 shrink-0 overflow-x-auto">
                {(['All', 'Central Ring', 'Outer Campus'] as const).map((floorOpt) => (
                  <button
                    key={floorOpt}
                    type="button"
                    onClick={() => setActiveFloor(floorOpt)}
                    className={`px-3 py-1.5 text-[10px] font-bold font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      activeFloor === floorOpt
                        ? 'bg-orange-500 text-white shadow-md'
                        : isLight
                          ? 'text-slate-600 hover:text-slate-900'
                          : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {floorOpt === 'All' ? 'All Zones' : floorOpt}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Filter Search Input */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search campus buildings, blocks or facilities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full px-3.5 py-2 rounded-xl text-xs font-mono font-medium outline-none border transition-all ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-orange-400 focus:bg-white' 
                    : 'bg-[#0f111a] border-white/5 text-slate-200 focus:border-orange-500/50 focus:bg-[#121522]'
                }`}
              />
            </div>

            {/* Live Interactive Blueprint Section */}
            <div className={`relative aspect-[16/11] w-full rounded-2xl overflow-hidden border transition-all duration-300 ${
              isLight ? 'bg-slate-50/55 border-slate-200' : 'bg-[#0a0c14] border-slate-900'
            }`}>
              
              {/* Grid blueprint guidelines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f603_1px,transparent_1px),linear-gradient(to_bottom,#3b82f605_1px,transparent_1px)] bg-[size:4%_6.5%] pointer-events-none" />

              {/* The interactive SVG layout */}
              <svg 
                viewBox="0 0 100 80" 
                className="w-full h-full p-2 select-none"
              >
                {/* River on the bottom left flowing */}
                <path 
                  d="M 0,38 C 5,42 12,47 18,52 C 24,57 32,64 40,71 C 45,75 48,78 51,80 L 0,80 Z" 
                  fill={isLight ? '#bae6fd' : '#072b4d'} 
                  opacity={isLight ? '0.6' : '0.45'} 
                />
                
                {/* River wave accents */}
                <path 
                  d="M 2,42 C 8,46 14,51 20,56 M 5,50 C 12,56 18,62 25,69" 
                  stroke={isLight ? '#7dd3fc' : '#0284c7'} 
                  strokeWidth="0.4"
                  strokeDasharray="2 2"
                  fill="none" 
                  opacity="0.8"
                />

                {/* River Label */}
                <text 
                  x="14" 
                  y="62" 
                  fontSize="2" 
                  fontFamily="monospace" 
                  fontWeight="bold" 
                  transform="rotate(32, 14, 62)" 
                  fill={isLight ? '#0369a1' : '#38bdf8'} 
                  opacity="0.5"
                >
                  RIVER WATERFRONT
                </text>

                {/* Stately Bridge (labeled "Bridge Bridge") */}
                <g opacity="0.85">
                  <line x1="44" y1="56" x2="33" y2="69" stroke={isLight ? '#475569' : '#94a3b8'} strokeWidth="1.6" />
                  <line x1="44" y1="56" x2="33" y2="69" stroke={isLight ? '#e2e8f0' : '#1e293b'} strokeWidth="0.4" strokeDasharray="1 1" />
                  <text x="36.5" y="61.5" fontSize="1.8" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" transform="rotate(-50, 36.5, 61.5)" fill={isLight ? '#1e293b' : '#f1f5f9'}>
                    Bridge Bridge
                  </text>
                </g>

                {/* Grand Circular Loop Road */}
                <circle 
                  cx="50" 
                  cy="38" 
                  r="13.5" 
                  fill="none" 
                  stroke={isLight ? '#e2e8f0' : '#1b1e2c'} 
                  strokeWidth="4.2" 
                />
                <circle 
                  cx="50" 
                  cy="38" 
                  r="13.5" 
                  fill="none" 
                  stroke={isLight ? '#cbd5e1' : '#11131e'} 
                  strokeWidth="0.2" 
                  strokeDasharray="1 1"
                />

                {/* Central Inner Park/Lawn */}
                <circle 
                  cx="50" 
                  cy="38" 
                  r="11.2" 
                  fill={isLight ? '#f0fdf4' : '#031e10'} 
                  stroke={isLight ? '#bbf7d0' : '#15803d'} 
                  strokeWidth="0.35" 
                />

                {/* Central Fountain model */}
                <g>
                  <circle cx="50" cy="38" r="1.4" fill="#38bdf8" />
                  <circle cx="50" cy="38" r="2.8" fill="none" stroke="#22d3ee" strokeWidth="0.25" opacity="0.6" className="animate-pulse" />
                  <circle cx="50" cy="38" r="4" fill="none" stroke="#06b6d4" strokeWidth="0.15" strokeDasharray="1 1" opacity="0.4" />
                </g>

                {/* Draw Compass Rose in the bottom right */}
                <g transform="translate(89, 69) scale(0.65)" opacity="0.9">
                  <circle cx="0" cy="0" r="7.8" fill="none" stroke={isLight ? '#cbd5e1' : '#334155'} strokeWidth="0.4" />
                  <line x1="0" y1="-10" x2="0" y2="10" stroke={isLight ? '#64748b' : '#475569'} strokeWidth="0.4" />
                  <line x1="-10" y1="0" x2="10" y2="0" stroke={isLight ? '#64748b' : '#475569'} strokeWidth="0.4" />
                  <polygon points="0,-10 -2.2,-2 0,0" fill="#f97316" />
                  <polygon points="0,-10 2.2,-2 0,0" fill="#ea580c" />
                  <polygon points="0,10 -2.2,2 0,0" fill={isLight ? '#64748b' : '#475569'} />
                  <polygon points="0,10 2.2,2 0,0" fill={isLight ? '#94a3b8' : '#334155'} />
                  <polygon points="10,0 2,-2.2 0,0" fill={isLight ? '#64748b' : '#475569'} />
                  <polygon points="10,0 2,2.2 0,0" fill={isLight ? '#94a3b8' : '#334155'} />
                  <polygon points="-10,0 -2,-2.2 0,0" fill={isLight ? '#64748b' : '#475569'} />
                  <polygon points="-10,0 -2,2.2 0,0" fill={isLight ? '#94a3b8' : '#334155'} />
                  <text x="0" y="-11" fontSize="3" fontWeight="black" textAnchor="middle" fill="#ea580c">N</text>
                  <text x="13.5" y="1" fontSize="2.2" textAnchor="middle" fill={isLight ? '#475569' : '#cbd5e1'}>E</text>
                  <text x="0" y="14" fontSize="2.2" textAnchor="middle" fill={isLight ? '#475569' : '#cbd5e1'}>S</text>
                  <text x="-13" y="1" fontSize="2.2" textAnchor="middle" fill={isLight ? '#475569' : '#cbd5e1'}>W</text>
                </g>

                {/* Top Title Shield */}
                <g transform="translate(50, 4.5)" opacity="0.95">
                  <rect x="-30" y="-3.5" width="60" height="6.2" rx="1.5" fill={isLight ? '#fff' : '#0d111c'} stroke={isLight ? '#e2e8f0' : '#1e293b'} strokeWidth="0.5" />
                  <text x="0" y="0.8" fontSize="2.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" fill={isLight ? '#1e293b' : '#f8fafc'} letterSpacing="0.4">
                    GMC CAMPUS MAP
                  </text>
                </g>

                {/* Interactive hotspots overlay */}
                {locations.map((loc) => {
                  const isSelected = loc.id === selectedRoomId;
                  const isFilteredOut = (activeFloor !== 'All' && loc.floor !== activeFloor) || 
                                       (searchQuery !== '' && !loc.name.toLowerCase().includes(searchQuery.toLowerCase()) && !loc.shortCode.toLowerCase().includes(searchQuery.toLowerCase()));
                  const cTheme = getCategoryColor(loc.category);

                  return (
                    <g
                      key={loc.id}
                      className="cursor-pointer transition-all duration-300 group"
                      onClick={() => setSelectedRoomId(loc.id)}
                      opacity={isFilteredOut ? 0.16 : 1}
                    >
                      {/* Structure Box */}
                      <rect
                        x={loc.coordinates.x}
                        y={loc.coordinates.y}
                        width={loc.coordinates.width}
                        height={loc.coordinates.height}
                        rx="1.5"
                        fill={isSelected ? cTheme.rgbBg : isLight ? '#ffffff' : '#0b0c16'}
                        stroke={isSelected ? cTheme.rgba : isLight ? '#cbd5e1' : '#1e293b'}
                        strokeWidth={isSelected ? '0.7' : '0.35'}
                        className="transition-all duration-300 group-hover:fill-orange-500/5 group-hover:stroke-orange-500/80"
                      />

                      {/* Accent highlight outline */}
                      {isSelected && (
                        <rect
                          x={loc.coordinates.x + 0.3}
                          y={loc.coordinates.y + 0.3}
                          width={loc.coordinates.width - 0.6}
                          height={loc.coordinates.height - 0.6}
                          rx="1"
                          fill="none"
                          stroke={cTheme.rgba}
                          strokeWidth="0.2"
                          strokeDasharray="1 1"
                        />
                      )}

                      {/* Center Room Code text */}
                      <text
                        x={loc.coordinates.x + loc.coordinates.width / 2}
                        y={loc.coordinates.y + loc.coordinates.height / 2 + 0.5}
                        fontSize="1.8"
                        fontFamily="monospace"
                        fontWeight="black"
                        textAnchor="middle"
                        fill={isSelected ? cTheme.rgba : isLight ? '#334155' : '#e2e8f0'}
                      >
                        {loc.shortCode}
                      </text>

                      {/* Small visual pulsing marker */}
                      <circle
                        cx={loc.markerPos.x}
                        y={loc.markerPos.y}
                        r="0.9"
                        fill={cTheme.rgba}
                      />
                      {isSelected && (
                        <circle
                          cx={loc.markerPos.x}
                          y={loc.markerPos.y}
                          r="2.2"
                          fill="none"
                          stroke={cTheme.rgba}
                          strokeWidth="0.2"
                          className="animate-ping"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Bottom live-status line */}
              <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none text-[8px] font-mono font-bold tracking-wider uppercase text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" /> Digital GMC Model Online
                </span>
                <span>SYSTEM PATRON: IHTIRAM ULLAH</span>
              </div>
            </div>
          </div>

          {/* Scrolling index list of building targets */}
          <div className="mt-4">
            <span className={`block text-[9px] font-mono leading-relaxed uppercase tracking-wider mb-2 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              Interactive Hotspot Registry Directory ({filteredLocations.length}):
            </span>
            <div className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto pr-1">
              {filteredLocations.map((loc) => {
                const isSelected = selectedRoomId === loc.id;
                const cColor = getCategoryColor(loc.category);
                return (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedRoomId(loc.id)}
                    className={`py-1 px-2 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-orange-500 border-orange-600 text-white shadow-sm'
                        : isLight 
                          ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                          : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:border-white/10'
                    }`}
                  >
                    <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : cColor.bg}`} /> 
                    {loc.name.replace('Department', '').replace('Postgraduate', '').replace('Visitor', '').replace('Girls', '').replace('Boys', '').replace('Campus', '').substring(0, 15)}...
                  </button>
                );
              })}
              {filteredLocations.length === 0 && (
                <span className="text-[10px] font-mono text-slate-500">No facilities matching current filters.</span>
              )}
            </div>
          </div>

        </div>

        {/* Right column (5 cols): Selected building panel updates */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
          
          {/* Detailed specifications panel */}
          <div className={`p-5 md:p-6 rounded-3xl border shadow-glass flex flex-col justify-between transition-colors duration-500 ${
            isLight ? 'bg-white/95 border-slate-200/80' : 'glass-panel border-white/5'
          }`}>
            <div>
              {/* Box Zone location */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-dashed border-slate-200 dark:border-white/5">
                <span className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-slate-100 dark:bg-white/5 border border-slate-201 dark:border-white/10 ${
                  isLight ? 'text-slate-700' : 'text-slate-300'
                }`}>
                  {selectedRoom.floor} Zone
                </span>

                <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider ${
                  selectedRoom.status === 'Active'
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 animate-pulse'
                    : 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400'
                }`}>
                  {selectedRoom.status === 'Active' ? '● Operational' : 'Scheduled'}
                </span>
              </div>

              <div>
                <h3 className={`text-xl md:text-2xl font-black font-display tracking-tight leading-snug mb-1 ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}>
                  {selectedRoom.name}
                </h3>
                
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-orange-500 mb-4 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {selectedRoom.category}
                </h4>

                <p className={`text-xs leading-relaxed mb-5 ${isLight ? 'text-slate-605' : 'text-slate-300'}`}>
                  {selectedRoom.description}
                </p>
              </div>

              {/* Grid capacities */}
              <div className="grid grid-cols-2 gap-4 py-3.5 rounded-2xl bg-slate-50/50 dark:bg-[#0c0d18] px-4 border border-slate-150 dark:border-white/5 mb-5">
                <div>
                  <span className={`block text-[8px] font-mono uppercase tracking-wider text-slate-500`}>
                    Seating / Space capacity
                  </span>
                  <span className={`text-sm font-black font-display ${isLight ? 'text-slate-800' : 'text-white'}`}>
                    {selectedRoom.capacity} PAX
                  </span>
                </div>
                <div>
                  <span className={`block text-[8px] font-mono uppercase tracking-wider text-slate-500`}>
                    Campus Plot ID Code
                  </span>
                  <span className="text-sm font-black font-mono text-orange-500">
                    {selectedRoom.shortCode}
                  </span>
                </div>
              </div>

              {/* Active features within target building */}
              <div className="space-y-4">
                <div>
                  <span className={`block text-[10px] font-bold font-mono uppercase tracking-wider mb-2 ${
                    isLight ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    Designated Activities & Program Streams
                  </span>
                  <div className="space-y-2">
                    {selectedRoom.activeTracks.map((track, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-start gap-2 text-xs leading-snug"
                      >
                        <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span className={isLight ? 'text-slate-700' : 'text-slate-300'}>{track}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className={`block text-[10px] font-bold font-mono uppercase tracking-wider mb-2 ${
                    isLight ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    Infrastructure & Utilities
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedRoom.amenities.map((amenity, idx) => (
                      <span
                        key={idx}
                        className={`text-[9px] font-mono font-semibold py-1 px-2 border rounded-lg ${
                          isLight
                            ? 'bg-white border-slate-200 text-slate-700'
                            : 'bg-white/5 border-white/5 text-slate-350'
                        }`}
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Quick helper info */}
            <div className={`mt-6 pt-4 border-t border-dashed flex gap-2.5 items-start text-[10px] leading-relaxed select-none ${
              isLight ? 'border-slate-150 text-slate-550' : 'border-white/5 text-slate-400'
            }`}>
              <Info className="w-4 h-4 text-orange-500 shrink-0" />
              <span>
                To access <strong>{selectedRoom.name}</strong>, refer to map hot point <strong>{selectedRoom.shortCode}</strong>. Volunteers are stationed details guides at the Administration Block.
              </span>
            </div>

          </div>

          {/* Need help box */}
          <div className={`p-5 rounded-3xl border shadow-glass flex items-center justify-between transition-colors duration-500 overflow-hidden relative ${
            isLight ? 'bg-white/95 border-slate-200/85' : 'glass-panel border-white/5'
          }`}>
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-orange-500/10 to-transparent blur-xl pointer-events-none" />

            <div className="flex items-center gap-3 relative z-10">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl shadow-md text-white">
                <Navigation className="w-5 h-5 antialiased" />
              </div>
              <div>
                <h4 className={`text-xs font-black font-display tracking-tight uppercase ${isLight ? 'text-slate-800' : 'text-white'}`}>
                  Need navigation guides?
                </h4>
                <p className={`text-[10px] font-mono leading-tight mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  Ask any student host or visit the Admin Block.
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedRoomId('fida-auditorium')}
              className={`text-[10px] font-bold font-mono tracking-wider text-orange-500 uppercase flex items-center gap-1 shrink-0 ${isLight ? 'bg-orange-50' : 'bg-orange-500/5'} px-3 py-1.5 rounded-xl border border-orange-500/10 cursor-pointer hover:bg-orange-500 hover:text-white transition-colors duration-300`}
            >
              Fida Auditorium &rarr;
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
