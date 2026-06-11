import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Ticket, Calendar, Clock, MapPin, User, Check, Download, AlertCircle } from 'lucide-react';
import { SubmissionItem, RegistrationData, AbstractData, PosterData, VideoData } from '../types';
import SocietyLogo from './SocietyLogo';

interface BoardingPassProps {
  item: SubmissionItem;
  theme: 'deep' | 'light';
}

export default function BoardingPass({ item, theme }: BoardingPassProps) {
  const isLight = theme === 'light';
  const { id, type, submittedAt, details } = item;
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Parse details and create strings
  let titleStr = "Submission Entry";
  let seatNo = "AC-SUB";
  let cabinClass = "Scholar Cabin";
  let boardingSubtitle = "Academic Day Gate Pass";
  let detailLabel = "Submitted File";
  let detailValue = "Unspecified file";

  if (type === 'registration') {
    const reg = details as RegistrationData;
    titleStr = reg.fullName;
    seatNo = reg.status === 'Faculty' ? 'FC-VIP' : 'AC-ST';
    cabinClass = reg.status === 'Faculty' ? 'Executive Tier' : 'Academic Class';
    boardingSubtitle = reg.status === 'Faculty' ? 'VIP MAIN AUDITORIUM' : 'STANDARD AUDITORIUM';
    detailLabel = "Sponsor Category";
    detailValue = `${reg.status} (${reg.academicYear || reg.facultyRole || 'General Member'})`;
  } else if (type === 'abstract') {
    const abs = details as AbstractData;
    titleStr = abs.presentingAuthor;
    seatNo = 'OJ-ORAL';
    cabinClass = 'Speaker Elite';
    boardingSubtitle = 'Oral Presentation Boarding';
    detailLabel = "Scientific Paper";
    detailValue = abs.title;
  } else if (type === 'poster') {
    const pos = details as PosterData;
    titleStr = pos.presentingAuthor;
    seatNo = 'DP-ARC';
    cabinClass = 'Poster Board';
    boardingSubtitle = 'Scientific Arcade Exhibition';
    detailLabel = "Poster Layout";
    detailValue = pos.title;
  } else if (type === 'video') {
    const vid = details as VideoData;
    titleStr = vid.presenter;
    seatNo = 'VD-PTCH';
    cabinClass = 'Digital Stream';
    boardingSubtitle = '3-Min Interactive Pitch';
    detailLabel = "Pitch Project";
    detailValue = vid.title;
  }

  // Generate a customized canvas copy of the ticket for image download
  const handleDownload = async () => {
    try {
      setDownloading(true);

      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 550;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Enable premium anti-aliasing text
      ctx.textBaseline = 'alphabetic';
      ctx.imageSmoothingEnabled = true;

      // 1. Background Fill (Gradients corresponding to theme)
      let bgGrad = ctx.createLinearGradient(0, 0, 1000, 550);
      if (isLight) {
        bgGrad.addColorStop(0, '#ffffff');
        bgGrad.addColorStop(1, '#f1f5f9');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1000, 550);
        
        ctx.strokeStyle = '#cbd5e1';
      } else {
        bgGrad.addColorStop(0, '#090b16');
        bgGrad.addColorStop(0.5, '#101326');
        bgGrad.addColorStop(1, '#05060b');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1000, 550);

        ctx.strokeStyle = '#334155';
      }

      // Outer border
      ctx.lineWidth = 1.5;
      ctx.strokeRect(10, 10, 980, 530);

      // 2. Structural Colors & Category Indicator strip on top
      let categoryColor = '#f97316'; // registration orange
      if (type === 'abstract') categoryColor = '#8b5cf6'; // purple
      if (type === 'poster') categoryColor = '#14b8a6'; // teal
      if (type === 'video') categoryColor = '#ec4899'; // rose

      ctx.fillStyle = categoryColor;
      ctx.fillRect(10, 10, 980, 12);

      // Separators
      ctx.strokeStyle = isLight ? '#e2e8f0' : '#1e293b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      // Horizontal separation line
      ctx.moveTo(10, 90);
      ctx.lineTo(990, 90);
      ctx.stroke();

      // Perforated line on the classical stub (x = 730)
      ctx.strokeStyle = isLight ? '#cbd5e1' : '#334155';
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(720, 10);
      ctx.lineTo(720, 540);
      ctx.stroke();
      ctx.setLineDash([]); // clear dash

      // Circular cutouts representing classic ticket perforators
      ctx.fillStyle = isLight ? '#f1f5f9' : '#06070d';
      ctx.beginPath();
      ctx.arc(720, 10, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(720, 540, 16, 0, Math.PI * 2);
      ctx.fill();

      // 3. Header Texts (University / Event details)
      ctx.fillStyle = categoryColor;
      ctx.font = 'bold 15px monospace';
      ctx.fillText('PASSENGER FLIGHT PASS', 40, 48);

      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
      ctx.fillText('GOMAL MEDICAL CONGRESS \'26', 40, 75);

      ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
      ctx.font = 'semibold 13px system-ui';
      ctx.textAlign = 'right';
      ctx.fillText('STUDENT RESEARCH SOCIETY -- GOMAL MEDICAL COLLEGE', 690, 48);

      ctx.fillStyle = categoryColor;
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`CATEGORY: ${type.toUpperCase()}`, 690, 75);
      ctx.textAlign = 'left'; // Reset to default

      // Title/Ornaments on ticket stub header
      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('BOARDING PASS', 750, 48);

      ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('STUB DESK COPY', 750, 75);

      // 4. Origin & Main route hubs (SRS to GMC)
      ctx.fillStyle = isLight ? '#64748b' : '#64748b';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('ORIGIN SITE', 40, 135);
      ctx.fillText('TERMINAL SITE', 380, 135);

      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'black 38px system-ui';
      ctx.fillText('SRS', 40, 175);
      ctx.fillText('GMC', 380, 175);

      ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
      ctx.font = '12px system-ui';
      ctx.fillText('Gomal Student Society', 40, 195);
      ctx.fillText('Fida Auditorium', 380, 195);

      // Flight route ornament (arrow and lines)
      ctx.strokeStyle = categoryColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(170, 160);
      ctx.lineTo(320, 160);
      ctx.stroke();

      // Arrow head
      ctx.fillStyle = categoryColor;
      ctx.beginPath();
      ctx.moveTo(320, 160);
      ctx.lineTo(305, 150);
      ctx.lineTo(305, 170);
      ctx.fill();

      ctx.fillStyle = isLight ? '#64748b' : '#94a3b8';
      ctx.font = 'italic 11px system-ui';
      ctx.fillText('FLIGHT GMC2x26', 200, 150);

      ctx.font = 'semibold 11px monospace';
      ctx.fillText(cabinClass, 200, 175);

      // 5. Grid details of participant
      let metaY = 250;
      ctx.strokeStyle = isLight ? '#e2e8f0' : '#1e293b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(40, 215);
      ctx.lineTo(680, 215);
      ctx.stroke();

      // Participant Details
      ctx.fillStyle = isLight ? '#64748b' : '#64748b';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('PASSENGER NAME', 40, 245);
      ctx.fillText('BOARDING DATE', 290, 245);
      ctx.fillText('SECURITY ACCESS', 490, 245);

      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'bold 15px system-ui';
      ctx.fillText(titleStr, 40, 270);
      ctx.fillText('7 SEPT 2026', 290, 270);
      ctx.fillText('APPROVED-OK', 490, 270);

      // Row separator
      ctx.beginPath();
      ctx.moveTo(40, 295);
      ctx.lineTo(680, 295);
      ctx.stroke();

      ctx.fillStyle = isLight ? '#64748b' : '#64748b';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('SEAT TIER NO.', 40, 325);
      ctx.fillText('GATE ENTRY CODE', 290, 325);
      ctx.fillText('EVENT TIMING', 490, 325);

      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'bold 15px system-ui';
      ctx.fillText(seatNo, 40, 350);
      ctx.fillText(id, 290, 350);
      ctx.fillText('08:00 AM - 03:00 PM', 490, 350);

      // Article Title Cargo field
      ctx.beginPath();
      ctx.moveTo(40, 375);
      ctx.lineTo(680, 375);
      ctx.stroke();

      ctx.fillStyle = isLight ? '#64748b' : '#64748b';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(detailLabel.toUpperCase(), 40, 405);
      
      ctx.fillStyle = isLight ? '#334155' : '#cbd5e1';
      ctx.font = 'bold 13px system-ui';
      // Truncate detail value if too long
      let printVal = detailValue;
      if (printVal.length > 70) printVal = printVal.substring(0, 67) + '...';
      ctx.fillText(printVal, 40, 430);

      // 6. Right Side Stub Drawing (including Stub passenger metadata)
      ctx.fillStyle = isLight ? '#64748b' : '#64748b';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('PASSENGER NAME', 750, 135);
      ctx.fillText('SEAT ALLOCATION', 750, 205);
      ctx.fillText('CABIN CLASS', 750, 275);
      ctx.fillText('GATE DEPARTURE', 750, 345);

      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'bold 14px system-ui';
      // Shorten passenger name for small stub
      let stubName = titleStr;
      if (stubName.length > 20) stubName = stubName.substring(0, 18) + '...';
      ctx.fillText(stubName, 750, 158);
      
      ctx.fillStyle = categoryColor;
      ctx.font = 'black 22px monospace';
      ctx.fillText(seatNo, 750, 230);

      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'semibold 13px system-ui';
      ctx.fillText(cabinClass, 750, 298);

      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('08:00 AM - 03:00 PM', 750, 368);

      // Draw custom barcodes
      ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
      let barcodeX = 750;
      let barcodeY = 415;
      let barcodeWidths = [3, 2, 4, 1, 3, 2, 4, 1, 2, 3, 4, 1, 2, 2, 3, 1, 4, 2, 1, 3, 2, 4, 1];
      for (let i = 0; i < barcodeWidths.length; i++) {
        if (i % 3 !== 0) {
          ctx.fillRect(barcodeX, barcodeY, barcodeWidths[i], 35);
        }
        barcodeX += barcodeWidths[i] + 1;
      }
      ctx.fillStyle = isLight ? '#64748b' : '#64748b';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`* ${id} *`, 820, 465);

      // 7. Render dynamic high fidelity QR code style grid on the main left section bottom-right (repositioned to prevent overlaps)
      let qrX = 570;
      let qrY = 105;
      let qrSize = 110;
      
      // QR Background card
      ctx.fillStyle = isLight ? '#f8fafc' : '#14172b';
      ctx.strokeStyle = isLight ? '#cbd5e1' : '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20, 10);
      ctx.fill();
      ctx.stroke();

      // Draw QR finder patterns (the three large squares at corners)
      ctx.fillStyle = '#0f172a'; // custom dark cells
      
      const drawFinder = (fx: number, fy: number) => {
        // Outer square
        ctx.fillRect(fx, fy, 35, 35);
        ctx.fillStyle = isLight ? '#f8fafc' : '#14172b';
        ctx.fillRect(fx + 5, fy + 5, 25, 25);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(fx + 10, fy + 10, 15, 15);
      };

      // Top Left finder
      drawFinder(qrX, qrY);
      // Top Right finder
      drawFinder(qrX + qrSize - 35, qrY);
      // Bottom Left finder
      drawFinder(qrX, qrY + qrSize - 35);

      // Populate simulation matrix blocks for medical security feel
      ctx.fillStyle = '#1e293b';
      // deterministic patterns based on character codes of safety ID
      let patternSeed = id.charCodeAt(0) + id.charCodeAt(1);
      for (let r = 0; r < 21; r++) {
        for (let c = 0; c < 21; c++) {
          // Avoid areas of finder blocks
          const isAtTL = r < 7 && c < 7;
          const isAtTR = r < 7 && c >= 14;
          const isAtBL = r >= 14 && c < 7;
          
          if (!isAtTL && !isAtTR && !isAtBL) {
            // deterministic pseudo-random QR noisings
            let num = (r * 13 + c * 37 + patternSeed) % 11;
            if (num > 5) {
              ctx.fillRect(qrX + c * (qrSize / 21), qrY + r * (qrSize / 21), (qrSize / 21) - 0.5, (qrSize / 21) - 0.5);
            }
          }
        }
      }

      // Small Red-Gold center dot in QR representing Gomal stamp
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(qrX + qrSize / 2, qrY + qrSize / 2, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(qrX + qrSize / 2, qrY + qrSize / 2, 6, 0, Math.PI * 2);
      ctx.fill();

      // 8. Footer Secure stamp
      ctx.fillStyle = isLight ? '#475569' : '#475569';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('SUBMITTED OK & VALIDATED SECURE -- GOMAL MEDICAL COLLEGE STUDENT RESEARCH SOCIETY', 40, 490);

      // Trigger actual Virtual anchor download
      const targetUrl = canvas.toDataURL('image/png');
      const dlLink = document.createElement('a');
      dlLink.href = targetUrl;
      dlLink.download = `GMC_BoardingPass_${id}_${type}.png`;
      document.body.appendChild(dlLink);
      dlLink.click();
      document.body.removeChild(dlLink);
    } catch (e) {
      console.error(e);
      alert('Error printing ticket canvas file.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Visual Boarding Pass Card */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className={`relative w-full rounded-3xl overflow-hidden font-sans border shadow-2xl transition-all duration-500 ease-out hover:shadow-black/20 ${
          isLight 
            ? 'bg-white/95 border-slate-200/80 text-slate-800 shadow-slate-200/50' 
            : 'bg-[#0f1124]/90 border-white/10 text-white shadow-black/90'
        } backdrop-blur-2xl`}
      >
        {/* Colorful visual category indicator strip on top */}
        <div className={`absolute top-0 inset-x-0 h-2 ${
          type === 'registration' ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-400' :
          type === 'abstract' ? 'bg-gradient-to-r from-purple-400 via-indigo-500 to-violet-500' :
          type === 'poster' ? 'bg-gradient-to-r from-teal-400 via-cyan-500 to-emerald-500' :
          'bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400'
        }`} />

        {/* Header containing society brand logo */}
        <div className={`p-4 sm:p-5 flex justify-between items-center border-b transition-all duration-500 ${
          isLight ? 'border-slate-100 bg-slate-50/40' : 'border-white/5 bg-white/[0.02]'
        }`}>
          <div className="flex items-center gap-3">
            {/* Handcrafted vector Student Research Society logo inside Boarding Pass */}
            <SocietyLogo size={34} showText={false} className="opacity-95" />
            <div>
              <span className={`block font-display font-extrabold text-xs sm:text-sm tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Student Research Society
              </span>
              <span className={`block text-[8px] sm:text-[9px] font-mono tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r ${
                type === 'registration' ? 'from-orange-500 to-amber-500' :
                type === 'abstract' ? 'from-purple-500 to-indigo-500' :
                type === 'poster' ? 'from-teal-500 to-emerald-500' :
                'from-rose-500 to-pink-500'
              } font-black`}>
                Gomal Medical College
              </span>
            </div>
          </div>

          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase border ${
            type === 'registration' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
            type === 'abstract' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
            type === 'poster' ? 'bg-teal-500/10 text-teal-400 border-teal-500/20' :
            'bg-rose-500/10 text-rose-400 border-rose-500/20'
          }`}>
            {type}
          </span>
        </div>

        {/* Main Boarding Pass Body grid */}
        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          
          {/* Main Passenger Information */}
          <div className="md:col-span-3 space-y-4 min-w-0">
            
            {/* Hub structure: SRS to GMC */}
            <div className="flex items-center justify-between gap-4 font-display min-w-0">
              <div className="min-w-0">
                <span className={`block text-[9px] font-mono uppercase tracking-wider ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Origin Hub</span>
                <span className={`text-2xl font-black ${isLight ? 'text-slate-900' : 'text-white'} leading-none`}>SRS</span>
                <span className={`block text-[9px] font-mono leading-none mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Gomal Society</span>
              </div>
              
              {/* Flight ornament */}
              <div className="flex flex-col items-center flex-1 max-w-[140px] px-2 relative min-w-0">
                <span className={`text-[8px] font-mono ${isLight ? 'text-slate-400' : 'text-slate-500'} mb-1`}>FLIGHT GMC26</span>
                <div className="w-full h-[1px] border-t border-dashed relative border-indigo-500/30">
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-0.5 rounded-full ${
                    isLight ? 'bg-slate-100 text-indigo-500' : 'bg-slate-950 text-indigo-300'
                  }`}>
                    <Ticket className="w-3.5 h-3.5 transform rotate-45" />
                  </div>
                </div>
                <span className={`text-[8px] font-mono font-bold mt-1 uppercase truncate w-full text-center ${isLight ? 'text-slate-600' : 'text-indigo-300'}`}>{cabinClass}</span>
              </div>

              <div className="text-right min-w-0">
                <span className={`block text-[9px] font-mono uppercase tracking-wider ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Terminal</span>
                <span className={`text-2xl font-black ${isLight ? 'text-slate-900' : 'text-white'} leading-none`}>GMC</span>
                <span className={`block text-[9px] font-mono leading-none mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Fida Auditorium</span>
              </div>
            </div>

            {/* Information Key Pairs */}
            <div className={`grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 border-t border-dashed pt-4 transition-colors duration-500 ${
              isLight ? 'border-slate-200' : 'border-white/5'
            }`}>
              <div className="min-w-0">
                <span className={`block text-[9px] font-mono uppercase tracking-wider ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Passenger Name</span>
                <span className={`text-xs sm:text-sm font-bold block truncate ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>{titleStr}</span>
              </div>

              <div className="min-w-0">
                <span className={`block text-[9px] font-mono uppercase tracking-wider ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Boarding Date</span>
                <span className={`text-xs sm:text-sm font-bold block truncate ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>7 Sept 2026</span>
              </div>

              <div className="min-w-0">
                <span className={`block text-[9px] font-mono uppercase tracking-wider ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Entrance Code</span>
                <span className={`text-xs sm:text-sm font-mono font-semibold block tracking-wide truncate ${isLight ? 'text-indigo-600' : 'text-indigo-400'}`}>{id}</span>
              </div>

              <div className="col-span-2 sm:col-span-3 min-w-0">
                <span className={`block text-[9px] font-mono uppercase tracking-wider ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>{detailLabel}</span>
                <p className={`text-xs leading-relaxed truncate font-mono ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  {type === 'registration' && `Phone: ${(details as RegistrationData).phoneNumber}`}
                  {type === 'abstract' && (details as AbstractData).title}
                  {type === 'poster' && (details as PosterData).title}
                  {type === 'video' && (details as VideoData).title}
                </p>
              </div>
            </div>
          </div>

          {/* Vertical Perforated Separation */}
          <div className="hidden md:flex flex-col items-center justify-between border-l border-dashed border-white/10 relative">
            <div className={`absolute -top-7 -left-2.5 w-5 h-5 rounded-full border-b transition-colors duration-500 ${
              isLight ? 'bg-slate-50/50 border-slate-200' : 'bg-[#090b14] border-white/5'
            }`} />
            <div className={`absolute -bottom-11 -left-2.5 w-5 h-5 rounded-full border-t transition-colors duration-500 ${
              isLight ? 'bg-slate-50/50 border-slate-200' : 'bg-[#090b14] border-white/5'
            }`} />
          </div>

          {/* Right Section: Ticket stub metadata and Custom QR Code */}
          <div className="flex flex-col justify-between pt-4 md:pt-0 border-t md:border-t-0 border-dashed border-white/10 md:pl-3 min-w-0">
            <div className="space-y-3 text-left md:text-right min-w-0">
              <div className="flex md:block justify-between items-center min-w-0">
                <span className={`block text-[8px] font-mono uppercase ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Seat Alloc</span>
                <span className={`text-lg font-black font-mono block tracking-tight truncate ${isLight ? 'text-slate-900' : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 animate-pulse'}`}>{seatNo}</span>
              </div>

              <div className="flex md:block justify-between items-center min-w-0">
                <span className={`block text-[8px] font-mono uppercase ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Entrance Gate</span>
                <span className={`text-xs font-semibold block uppercase truncate ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Fida Auditorium</span>
              </div>

              <div className="flex md:block justify-between items-center text-[9px] min-w-0">
                <span className={`block font-mono uppercase ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Gate Open</span>
                <span className={`font-mono text-[10px] font-semibold block truncate ${isLight ? 'text-indigo-600' : 'text-indigo-300'}`}>08:00 AM</span>
              </div>
            </div>

            {/* Custom vector QR code render with centering SRS micro-badge */}
            <div className="mt-4 flex flex-col items-center justify-center">
              <div className={`p-2 rounded-xl border relative shadow-md ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#12152a] border-white/5'
              }`}>
                {/* SVG QR grid representation */}
                <svg width="78" height="78" viewBox="0 0 21 21" className="text-slate-800 dark:text-white">
                  {/* Outer corner marks (Finder Blocks) */}
                  <g fill="currentColor">
                    {/* TL */}
                    <path d="M0,0 h7 v7 h-7 z M1,1 h5 v5 h-5 z M2,2 h3 v3 h-3 z" />
                    {/* TR */}
                    <path d="M14,0 h7 v7 h-7 z M15,1 h5 v5 h-5 z M16,2 h3 v3 h-3 z" />
                    {/* BL */}
                    <path d="M0,14 h7 v7 h-7 z M1,15 h5 v5 h-5 z M2,16 h3 v3 h-3 z" />
                  </g>

                  {/* Programmatic simulated inner matrix bytes noise */}
                  <g fill="currentColor" opacity="0.8">
                    <rect x="9" y="1" width="1" height="1" />
                    <rect x="11" y="2" width="2" height="1" />
                    <rect x="8" y="4" width="2" height="2" />
                    <rect x="12" y="5" width="1" height="2" />
                    <rect x="2" y="9" width="1" height="1" />
                    <rect x="4" y="11" width="2" height="1" />
                    <rect x="9" y="8" width="1" height="4" />
                    <rect x="10" y="12" width="3" height="1" />
                    <rect x="15" y="9" width="4" height="1" />
                    <rect x="18" y="11" width="1" height="3" />
                    <rect x="16" y="14" width="2" height="1" />
                    <rect x="11" y="15" width="1" height="3" />
                    <rect x="8" y="18" width="3" height="1" />
                    <rect x="14" y="17" width="1" height="3" />
                  </g>

                  {/* Micro medical symbol logo centering dot */}
                  <rect x="9.5" y="9.5" width="2" height="2" fill="#ef4444" />
                </svg>
              </div>
              <span className={`text-[7px] font-mono tracking-widest mt-1 uppercase ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>* SECURE PASS *</span>
            </div>
          </div>
        </div>

        {/* Boarding Pass Bottom Banner with check status */}
        <div className={`p-3 px-5 text-[8px] sm:text-[9px] font-mono flex items-center justify-between border-t border-dashed transition-all duration-500 ${
          isLight ? 'border-slate-100 bg-slate-50/40 text-slate-400' : 'border-white/5 bg-white/[0.01]'
        }`}>
          <span className="truncate uppercase text-slate-500">
            SRS MEDICAL GATEWAY &bull; VALIDATED TICKET ID: {id}
          </span>
          <span className="shrink-0 flex items-center gap-1 text-emerald-400 text-[10px] font-semibold">
            <Check className="w-3.5 h-3.5 stroke-[3]" /> SECURE
          </span>
        </div>
      </motion.div>

      {/* Premium glowing button to trigger canvas high-res generator */}
      <button
        onClick={handleDownload}
        disabled={downloading}
        type="button"
        className="w-full py-3 px-5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:to-pink-600 shadow-lg hover:shadow-indigo-500/20 active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group border border-white/10"
      >
        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <Download className={`w-4 h-4 ${downloading ? 'animate-bounce' : 'group-hover:translate-y-0.5 transition-transform'}`} />
        {downloading ? 'Compiling Ticket Asset...' : 'Download Boarding Pass (PNG)'}
      </button>

      {/* Help metadata explaining how to print or download */}
      <div className={`p-2.5 rounded-xl border flex gap-2 items-start transition-colors duration-550 leading-relaxed text-[10px] ${
        isLight 
          ? 'bg-amber-50/60 border-amber-100/80 text-amber-800' 
          : 'bg-amber-500/5 border-amber-500/10 text-amber-300/80'
      }`}>
        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <span>
          Click <strong>Download Boarding Pass</strong> to generate a high-definition physical card with your clearance QR code, seat tier, and receipt details recorded. Keep this card safe for entrance check-in at Fida Auditorium.
        </span>
      </div>
    </div>
  );
}
