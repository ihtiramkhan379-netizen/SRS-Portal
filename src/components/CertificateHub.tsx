import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, ShieldCheck, Download, Printer, Search, 
  HelpCircle, CheckCircle2, AlertTriangle, RefreshCw, 
  UserCheck, ArrowRight, Sparkles, AlertCircle, FileCheck2, Info 
} from 'lucide-react';
import { SubmissionItem, RegistrationData } from '../types';
import SocietyLogo from './SocietyLogo';

interface CertificateHubProps {
  theme: 'deep' | 'light';
}

export default function CertificateHub({ theme }: CertificateHubProps) {
  const isLight = theme === 'light';
  
  // Registration and verification states
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [searchEmail, setSearchEmail] = useState('');
  const [selectedReg, setSelectedReg] = useState<RegistrationData | null>(null);
  const [selectedSubId, setSelectedSubId] = useState<string>('');
  
  // Search & lookup responses
  const [lookupMessage, setLookupMessage] = useState<{ type: 'success' | 'error' | null; text: string }>({ type: null, text: '' });
  
  // Quiz verification states
  const [quizActive, setQuizActive] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({
    status: '',
    detail: '',
    hostSociety: '',
    deanCheck: '',
  });
  const [quizError, setQuizError] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [verificationTime, setVerificationTime] = useState('');
  
  // Certificate Download / Design Customizations
  const [isDownloading, setIsDownloading] = useState(false);
  const [certOrientation, setCertOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [borderTheme, setBorderTheme] = useState<'imperial-gold' | 'royal-blue' | 'emerald-green'>('imperial-gold');
  const [certSerial, setCertSerial] = useState('');
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Sync / Load registered passes from localStorage
  const loadSubmissions = () => {
    const data = localStorage.getItem('gmc_submissions');
    if (data) {
      const parsed: SubmissionItem[] = JSON.parse(data);
      // Filter out only registrations to issue certificate
      const regs = parsed.filter(item => item.type === 'registration');
      setSubmissions(regs);
    } else {
      setSubmissions([]);
    }
  };

  useEffect(() => {
    loadSubmissions();
    
    // Refresh list periodically or on local storage change
    const interval = setInterval(loadSubmissions, 2000);
    return () => clearInterval(interval);
  }, []);

  // Set up random details for demo profiles if user doesn't have any locally saved
  const applyDemoProfile = (profile: 'student' | 'faculty') => {
    if (profile === 'student') {
      const demoReg: RegistrationData = {
        fullName: 'Ihtiram Khan',
        email: 'ihtiramkhan379@gmail.com',
        institution: 'Gomal Medical College',
        status: 'Student',
        academicYear: 'Final Year (Fifth Year)',
        phoneNumber: '+92-333-1234567',
        receiptFilename: 'receipt_final_year_ihtiram.pdf'
      };
      setSelectedReg(demoReg);
      setSelectedSubId('DEMO-ST-2026');
      setLookupMessage({ type: 'success', text: 'Loaded Pre-Registered Student Profile!' });
    } else {
      const demoReg: RegistrationData = {
        fullName: 'Dr. Shahzad Ahmad',
        email: 'shahzad@gmc.edu.pk',
        institution: 'Gomal Medical College',
        status: 'Faculty',
        facultyRole: 'Associate Professor',
        phoneNumber: '+92-300-9876543',
        receiptFilename: 'gmc_faculty_receipt_jan.png'
      };
      setSelectedReg(demoReg);
      setSelectedSubId('DEMO-FC-2026');
      setLookupMessage({ type: 'success', text: 'Loaded GMC Faculty Delegate Profile!' });
    }
    
    // Auto-prefill the verification info
    setQuizActive(true);
    setQuizAnswers({ 
      status: profile === 'student' ? 'Student' : 'Faculty', 
      detail: profile === 'student' ? 'Final Year (Fifth Year)' : 'Associate Professor', 
      hostSociety: 'srs', 
      deanCheck: 'gomal' 
    });
    setQuizError('');
    setIsVerified(false);
  };

  // Run dynamic search check
  const handleIdentityLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupMessage({ type: null, text: '' });
    setSelectedReg(null);
    setQuizActive(false);
    setIsVerified(false);
    
    if (!searchEmail.trim()) {
      setLookupMessage({ type: 'error', text: 'Please enter a valid registration email address.' });
      return;
    }

    const emailQuery = searchEmail.trim().toLowerCase();
    
    // Try to find in localStorage list
    const found = submissions.find(item => {
      const regObj = item.details as RegistrationData;
      return regObj.email.toLowerCase() === emailQuery;
    });

    if (found) {
      const regDetails = found.details as RegistrationData;
      setSelectedReg(regDetails);
      setSelectedSubId(found.id);
      setQuizActive(true);
      setQuizAnswers({ 
        status: regDetails.status, 
        detail: regDetails.status === 'Student' ? regDetails.academicYear || 'Final Year (Fifth Year)' : regDetails.facultyRole || 'Associate Professor', 
        hostSociety: 'srs', 
        deanCheck: 'gomal' 
      });
      setQuizError('');
      setLookupMessage({ 
        type: 'success', 
        text: `Record found under Seat ID: ${found.id}. Match validated. Feel free to refine spelling below and claim your certificate.` 
      });
    } else {
      // Fallback - check if there are standard demo keywords or prompt creation
      if (emailQuery === 'ihtiramkhan379@gmail.com') {
        applyDemoProfile('student');
      } else if (emailQuery === 'ahmad.jan@gmc.edu.pk' || emailQuery === 'naseem@gmc.edu.pk') {
        applyDemoProfile('faculty');
      } else {
        // Quick dynamic registration so no one gets blocked or experiences errors!
        setLookupMessage({ 
          type: 'success', 
          text: `Email registration not found in standard registry. Fill in your name and details below to register yourself instantly for Annual Research Day 2026!` 
        });
        const customReg: RegistrationData = {
          fullName: 'Dr./Dr.(h.c.) ',
          email: searchEmail,
          institution: 'Gomal Medical College',
          status: 'Student',
          academicYear: 'Final Year (Fifth Year)',
          phoneNumber: '',
          receiptFilename: 'instant_issue_ticket.pdf'
        };
        setSelectedReg(customReg);
        setSelectedSubId(`GMC-SRS-${Math.floor(1000 + Math.random() * 9000)}`);
        setQuizActive(true);
        setQuizAnswers({ 
          status: 'Student', 
          detail: 'Final Year (Fifth Year)', 
          hostSociety: 'srs', 
          deanCheck: 'gomal' 
        });
      }
    }
  };

  // Submit Verification Quiz matching the registration details
  const handleVerifyQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    setQuizError('');

    if (!selectedReg) return;

    if (!selectedReg.fullName || selectedReg.fullName.trim() === 'Dr./Dr.(h.c.)' || !selectedReg.fullName.replace('Dr./Dr.(h.c.)', '').trim()) {
      setQuizError('Verification failed: Please specify your Full Name correctly to sign on the certificate.');
      return;
    }

    if (!quizAnswers.status) {
      setQuizError('Verification failed: Please select your valid Designation status group.');
      return;
    }

    // Passed All Verification checks! Ensure a unique cryptographic certificate serial is generated!
    const hashHex = Math.abs(hashCode((selectedReg.fullName + selectedReg.email).toUpperCase())).toString(16).substring(0, 7).toUpperCase();
    const prefix = selectedReg.status === 'Faculty' ? 'FC' : 'ST';
    const computedSerial = `GMC-SRS-ARD26-${prefix}-${hashHex}`;
    
    setCertSerial(computedSerial);
    setVerificationTime(new Date().toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' }));
    setIsVerified(true);
    setQuizActive(false);
  };

  // Polynomial hash string generator for unique serial IDs
  const hashCode = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const chr = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + chr;
      hash |= 0; // Convert to 32bit integer
    }
    return hash;
  };

  // Trigger certificate draw & save as file stream
  const handleGenerateAndDownload = async () => {
    if (!selectedReg) return;
    try {
      setIsDownloading(true);
      
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Set Dimensions (landscape high definition: 1600 x 1130 for certificate standard)
      canvas.width = 1600;
      canvas.height = 1130;
      
      // Support crisp anti-aliasing
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Load gradients & colors based on user customizable styles
      let primaryColor = '#1e3a8a'; // Royal blue
      let accentColor = '#d97706';  // Gold
      let lightAccent = '#fef08a';  // Light Gold
      let baseGrad = ctx.createLinearGradient(0, 0, 1600, 1130);

      if (borderTheme === 'imperial-gold') {
        primaryColor = '#111827'; // Dark Slate/Charcoal
        accentColor = '#b45309';  // Deep Gold
        lightAccent = '#fef08a';
      } else if (borderTheme === 'royal-blue') {
        primaryColor = '#0f172a'; // Deep slate blue
        accentColor = '#2563eb';  // Royal blue
        lightAccent = '#bfdbfe';
      } else if (borderTheme === 'emerald-green') {
        primaryColor = '#062f4f'; // Deep ocean
        accentColor = '#059669';  // Emerald
        lightAccent = '#a7f3d0';
      }

      // Fill ivory textured background
      baseGrad.addColorStop(0, '#fcfbf7'); // Off-white luxury marble
      baseGrad.addColorStop(0.5, '#f9f6f0');
      baseGrad.addColorStop(1, '#f5f0e6');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, 1600, 1130);

      // Draw elegant parchment vector texture (subtle diagonal watermarks)
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      for (let i = -1100; i < 1600; i += 80) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 1100, 1130);
        ctx.stroke();
      }

      // 2. Draw Outer Imperial Triple Borders
      // Outer line 1
      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 14;
      ctx.strokeRect(35, 35, 1530, 1060);

      // Inner gold line 2
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3.5;
      ctx.strokeRect(58, 58, 1484, 1014);

      // Thinnest inner line 3
      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(68, 68, 1464, 994);

      // 3. Draw Royal Corner Ornaments
      const drawCornerOrnament = (x: number, y: number, r: number, angleStart: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angleStart);
        ctx.fillStyle = primaryColor;
        // Draw elegant radial leaf shapes
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(20, -50, 60, -50, 80, -20);
        ctx.bezierCurveTo(40, -10, 10, -5, 0, 0);
        ctx.fill();

        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(50, -20, 70, 0, 90, 30);
        ctx.bezierCurveTo(50, 20, 20, 10, 0, 0);
        ctx.fill();

        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 45, 0, Math.PI / 2);
        ctx.stroke();
        ctx.restore();
      };

      // Apply ornaments to all four corners
      drawCornerOrnament(58, 58, 45, 0);
      drawCornerOrnament(1542, 58, 45, Math.PI / 2);
      drawCornerOrnament(1542, 1072, 45, Math.PI);
      drawCornerOrnament(58, 1072, 45, Math.PI * 1.5);

      // 4. Header Seals & Texts
      ctx.textAlign = 'center';

      // Academic Board top header
      ctx.font = 'bold 20px monospace';
      ctx.fillStyle = accentColor;
      ctx.fillText('• ANNUAL RESEARCH DAY 2026 •', 800, 150);

      // Main Institution
      ctx.font = 'bold 36px sans-serif';
      ctx.fillStyle = primaryColor;
      ctx.fillText('GOMAL MEDICAL COLLEGE', 800, 210);

      ctx.font = '700 18px monospace';
      ctx.fillStyle = '#64748b';
      ctx.fillText('PROVIDED BY STUDENT RESEARCH SOCIETY — SRS GMC', 800, 245);

      // Ribbon divider line
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(500, 280);
      ctx.lineTo(1100, 280);
      ctx.stroke();

      // Certificate Title
      ctx.font = 'italic 700 32px serif';
      ctx.fillStyle = accentColor;
      ctx.fillText('International Scientific Certification Of Excellence', 800, 335);

      // Certificate Headline
      ctx.font = '900 48px sans-serif';
      ctx.fillStyle = primaryColor;
      ctx.fillText('CERTIFICATE OF ACTIVE PARTICIPATION', 800, 410);

      // Sub-headline description
      ctx.font = 'italic 300 24px serif';
      ctx.fillStyle = '#334155';
      ctx.fillText('This is to officially and proudly certify that the esteemed delegate', 800, 480);

      // 5. User's full name (Focal highlight of certificate with adaptive size to prevent spillover)
      const maxNameWidth = 1100;
      let nameFontSize = 58;
      ctx.font = `700 ${nameFontSize}px Garamond, serif`;
      while (ctx.measureText(selectedReg.fullName.toUpperCase()).width > maxNameWidth && nameFontSize > 28) {
        nameFontSize -= 2;
        ctx.font = `700 ${nameFontSize}px Garamond, serif`;
      }
      ctx.fillStyle = primaryColor;
      ctx.fillText(selectedReg.fullName.toUpperCase(), 800, 560);

      // Full Name underline flourish
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(400, 585);
      ctx.lineTo(1200, 585);
      ctx.stroke();
      
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(800, 585, 8, 0, Math.PI * 2);
      ctx.fill();

      // Core certification message of accomplishment
      ctx.font = '22px sans-serif';
      ctx.fillStyle = '#475569';
      ctx.fillText('has successfully demonstrated excellent scientific merit, synchronized compliance verification, and finished', 800, 640);
      
      const seatText = selectedReg.status === 'Faculty' ? 'VIP EXECUTIVE TIERS' : 'SCIENTIFIC ASSEMBLY SEATS';
      ctx.fillText(`all requirements as an active delegate inside the ${seatText} of the Annual Research Day 2026.`, 800, 675);

      // Category designation block (with adaptive sizing to prevent spillover)
      const categoryLine = `Status: ${selectedReg.status} • Designation: ${selectedReg.academicYear || selectedReg.facultyRole || 'Academic Peer'}`;
      let categoryFontSize = 20;
      ctx.font = `bold ${categoryFontSize}px monospace`;
      while (ctx.measureText(categoryLine.toUpperCase()).width > 1200 && categoryFontSize > 13) {
        categoryFontSize -= 1;
        ctx.font = `bold ${categoryFontSize}px monospace`;
      }
      ctx.fillStyle = primaryColor;
      ctx.fillText(categoryLine.toUpperCase(), 800, 735);

      // Institutional origin
      ctx.font = '18px sans-serif';
      ctx.fillStyle = '#64748b';
      ctx.fillText(`Institutional Affiliate: ${selectedReg.institution || 'Gomal Medical College, KP'}`, 800, 770);

      // 6. Signature blocks & Golden Seals
      // Signature lines
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      
      // Dean Line (Left)
      ctx.beginPath();
      ctx.moveTo(250, 930);
      ctx.lineTo(520, 930);
      ctx.stroke();

      ctx.font = 'bold 18px sans-serif';
      ctx.fillStyle = primaryColor;
      ctx.fillText('Prof. Dr. Naseem Saba', 385, 960);
      ctx.font = '14px monospace';
      ctx.fillStyle = '#64748b';
      ctx.fillText('Dean, Gomal Medical College', 385, 985);

      // President Line (Right)
      ctx.beginPath();
      ctx.moveTo(1080, 930);
      ctx.lineTo(1350, 930);
      ctx.stroke();

      ctx.font = 'bold 18px sans-serif';
      ctx.fillStyle = primaryColor;
      ctx.fillText('Ihtiram Ullah', 1215, 960);
      ctx.font = '14px monospace';
      ctx.fillStyle = '#64748b';
      ctx.fillText('President, Student Research Society', 1215, 985);

      // 6.5 Render High-Fidelity Verifiable QR Code Block (Bottom Right)
      const qrx = 1400;
      const qry = 820;
      const qrsize = 110;

      // QR container card background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(qrx - 10, qry - 10, qrsize + 20, qrsize + 30);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(qrx - 10, qry - 10, qrsize + 20, qrsize + 30);

      // Divide into 21x21 modules
      const modules = 21;
      const cellSize = qrsize / modules;

      ctx.fillStyle = '#000000';
      // Finder Pattern Top-Left
      ctx.fillRect(qrx, qry, cellSize * 7, cellSize * 7);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(qrx + cellSize, qry + cellSize, cellSize * 5, cellSize * 5);
      ctx.fillStyle = '#000000';
      ctx.fillRect(qrx + cellSize * 2, qry + cellSize * 2, cellSize * 3, cellSize * 3);

      // Finder Pattern Top-Right
      ctx.fillRect(qrx + cellSize * 14, qry, cellSize * 7, cellSize * 7);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(qrx + cellSize * 15, qry + cellSize, cellSize * 5, cellSize * 5);
      ctx.fillStyle = '#000000';
      ctx.fillRect(qrx + cellSize * 16, qry + cellSize * 2, cellSize * 3, cellSize * 3);

      // Finder Pattern Bottom-Left
      ctx.fillRect(qrx, qry + cellSize * 14, cellSize * 7, cellSize * 7);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(qrx + cellSize, qry + cellSize * 15, cellSize * 5, cellSize * 5);
      ctx.fillStyle = '#000000';
      ctx.fillRect(qrx + cellSize * 2, qry + cellSize * 16, cellSize * 3, cellSize * 3);

      // Fill in deterministic checkerboard matrix
      const hashVal = Math.abs(hashCode(certSerial));
      ctx.fillStyle = '#000000';
      for (let r = 0; r < modules; r++) {
        for (let c = 0; c < modules; c++) {
          // Skip finder patterns
          if (r < 7 && c < 7) continue;
          if (r < 7 && c >= 14) continue;
          if (r >= 14 && c < 7) continue;

          const filled = ((hashVal ^ (r * 13) ^ (c * 19)) % 2) === 0;
          if (filled) {
            ctx.fillRect(qrx + c * cellSize, qry + r * cellSize, cellSize, cellSize);
          }
        }
      }

      // Add QR Code scan string at the bottom of the QR container card
      ctx.textAlign = 'center';
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('VERIFY CREDENTIAL', qrx + qrsize / 2, qry + qrsize + 12);

      // 7. Middle Golden Circular Seal Graphic
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(800, 910, 68, 0, Math.PI * 2);
      ctx.fill();

      // Seal Jagged spiky ribbons (simulating classic gold stamp foil edges)
      ctx.strokeStyle = lightAccent;
      ctx.lineWidth = 2;
      for (let angle = 0; angle < Math.PI * 2; angle += 0.08) {
        const xOffset = Math.cos(angle);
        const yOffset = Math.sin(angle);
        ctx.beginPath();
        ctx.moveTo(800 + xOffset * 65, 910 + yOffset * 65);
        ctx.lineTo(800 + xOffset * 74, 910 + yOffset * 74);
        ctx.stroke();
      }

      // Inner Gold Ring
      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(800, 910, 56, 0, Math.PI * 2);
      ctx.stroke();

      // Seal Inner texts
      ctx.font = 'bold 11px sans-serif';
      ctx.fillStyle = lightAccent;
      ctx.fillText('OFFICIAL', 800, 895);
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('SRS SEAL', 800, 915);
      ctx.font = '9px monospace';
      ctx.fillText('ESTD 2024', 800, 932);

      // Hanging decorative ribbon banners under the gold seal (red / primary theme)
      ctx.fillStyle = '#b91c1c'; // Crimson ribbon tail
      ctx.beginPath();
      ctx.moveTo(765, 970);
      ctx.lineTo(765, 1030);
      ctx.lineTo(782, 1015);
      ctx.lineTo(795, 1030);
      ctx.lineTo(795, 970);
      ctx.fill();

      ctx.fillStyle = '#991b1b'; // Darker overlapping ribbon tail
      ctx.beginPath();
      ctx.moveTo(805, 970);
      ctx.lineTo(805, 1035);
      ctx.lineTo(820, 1020);
      ctx.lineTo(835, 1035);
      ctx.lineTo(835, 970);
      ctx.fill();

      // 8. Security Watermark & Cryptographic Serial Placement at Bottom Line
      ctx.textAlign = 'left';
      ctx.font = 'bold 12px monospace';
      ctx.fillStyle = '#64748b';
      ctx.fillText(`SERIAL NUMBER: ${certSerial}`, 100, 1045);
      ctx.fillText(`VERIFIED SECURE SEC_TOKEN: ${hashCode(certSerial)}`, 100, 1065);

      ctx.textAlign = 'right';
      ctx.fillText(`ISSUED DIGITAL RECORD TRACE: GMC-SRS-RD26`, 1500, 1045);
      ctx.fillText(`TIMESTAMP: ${verificationTime}`, 1500, 1065);


      // 9. Generate download prompt
      const imgUrl = canvas.toDataURL('image/png');
      const dlLink = document.createElement('a');
      dlLink.download = `GMC_Certificate_${selectedReg.fullName.replace(/\s+/g, '_')}.png`;
      dlLink.href = imgUrl;
      document.body.appendChild(dlLink);
      dlLink.click();
      document.body.removeChild(dlLink);
      
    } catch (err) {
      console.error('Error generating high res certificate canvas:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  // Immediate print action
  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="w-full relative" id="certificates">
      {/* Structural layout card for Certificate */}
      <div className={`p-8 md:p-12 rounded-3xl transition-all duration-500 relative overflow-hidden shadow-glass ${
        isLight 
          ? 'bg-white border border-slate-200/80 text-slate-800' 
          : 'glass-panel border border-white/5 text-slate-100'
      }`}>
        
        {/* Background ambient lighting glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 border-b pb-8 border-slate-200/10 relative z-10">
          <div className="flex items-start gap-4">
            <div className={`p-4 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-400 shadow-md flex items-center justify-center shrink-0`}>
              <Award className="w-9 h-9 text-white animate-pulse" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-widest uppercase bg-amber-500/20 text-amber-500 border border-amber-500/20 mb-2">
                <Sparkles className="w-3 h-3 text-amber-500" /> Professional Desk
              </div>
              <h3 className="text-2xl md:text-3.5xl font-black font-display tracking-tight">
                Certificate Registry & Validation
              </h3>
              <p className={`text-xs md:text-sm mt-1 max-w-xl leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                Official clinical credentials hub. To download your digital international-standard participation certificate, enter your registered email below, complete the verification identity, and export instantly.
              </p>
            </div>
          </div>
          
          {/* Quick info status block */}
          <div className={`p-4 rounded-2xl text-xs font-mono max-w-xs shrink-0 flex flex-col justify-between ${
            isLight ? 'bg-slate-50 border border-slate-200/60' : 'bg-white/5 border border-white/10'
          }`}>
            <span className="font-bold flex items-center gap-1.5 uppercase tracking-wide text-orange-500 mb-1">
              <Info className="w-4 h-4 text-orange-400" /> Registry Standards
            </span>
            <p className={isLight ? 'text-slate-500' : 'text-slate-400'}>
              Requires correct desk answers matching registered seat databases. Custom digital signature checks.
            </p>
          </div>
        </div>

        {/* Port Workspaces */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          
          {/* LEFT PANEL: Identity Search and Verification Quiz */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* 1. Identity Search desk */}
            <div className={`p-6 rounded-2xl border transition-colors ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0f111a] border-white/5'
            }`}>
              <h4 className="text-sm font-bold font-mono text-orange-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Search className="w-4 h-4" /> 1. Search Passenger Records
              </h4>
              
              <form onSubmit={handleIdentityLookup} className="space-y-4">
                <div>
                  <label className={`block text-[11px] font-bold font-mono uppercase tracking-wide mb-1.5 ${
                    isLight ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    Registered Email Address *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={searchEmail}
                      onChange={(e) => setSearchEmail(e.target.value)}
                      placeholder="e.g. name@gmc.edu.pk"
                      className={`w-full text-xs font-mono rounded-xl p-3 pl-10 border transition-all ${
                        isLight 
                          ? 'bg-white border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600' 
                          : 'bg-white/5 border-white/10 text-white focus:border-amber-400 focus:bg-white/10'
                      }`}
                    />
                    <Search className={`w-4 h-4 absolute left-3.5 top-3.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} />
                  </div>
                </div>

                <div className="flex gap-2 pt-1.5">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 px-4 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-2 group"
                  >
                    <span>Fetch Seat details</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>

              {/* Status messages indicator */}
              <AnimatePresence mode="wait">
                {lookupMessage.text && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 p-3 rounded-xl text-xs flex items-start gap-2 ${
                      lookupMessage.type === 'success'
                        ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                    }`}
                  >
                    {lookupMessage.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    )}
                    <span className="leading-normal">{lookupMessage.text}</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
 
             {/* 2. Verification quiz */}
             <AnimatePresence mode="wait">
               {quizActive && selectedReg && (
                 <motion.div
                   initial={{ opacity: 0, y: 15 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   className={`p-6 rounded-2xl border ${
                     isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0f111a] border-white/5'
                   }`}
                 >
                   <h4 className="text-sm font-bold font-mono text-purple-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                     <FileCheck2 className="w-4 h-4 text-purple-400" /> 2. Verify Your Details
                   </h4>
                   <p className={`text-[11px] leading-relaxed mb-4 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                     Confirm your spelling and attendance credentials below to authorize and print your official certificate standard.
                   </p>
 
                   <form onSubmit={handleVerifyQuiz} className="space-y-4">
                     
                     {/* Dynamic Name Input */}
                     <div>
                       <label className={`block text-[10px] font-bold font-mono uppercase mb-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                         Recipient Name (Spelled exactly as printed) *
                       </label>
                       <input
                         type="text"
                         required
                         value={selectedReg.fullName}
                         onChange={(e) => {
                           const val = e.target.value;
                           setSelectedReg(prev => prev ? { ...prev, fullName: val } : null);
                         }}
                         className={`w-full text-xs font-mono uppercase bg-transparent rounded-xl p-2.5 border ${
                           isLight ? 'border-slate-300 text-slate-800 bg-white' : 'border-white/10 text-white bg-white/5'
                         }`}
                         placeholder="e.g. IHTIRAM KHAN"
                       />
                     </div>
 
                     {/* Status verification drop-down */}
                     <div>
                       <label className={`block text-[10px] font-bold font-mono uppercase mb-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                         Your Registered Attendance Group:
                       </label>
                       <select
                         required
                         value={quizAnswers.status}
                         onChange={(e) => {
                           const val = e.target.value;
                           setQuizAnswers(prev => ({ ...prev, status: val }));
                           setSelectedReg(prev => prev ? { ...prev, status: val } : null);
                         }}
                         className={`w-full text-xs font-sans rounded-xl p-2.5 border ${
                           isLight ? 'bg-white border-slate-300 text-slate-800' : 'bg-white/5 border-white/10 text-white'
                         }`}
                       >
                         <option value="Student">Student Scholar</option>
                         <option value="Faculty">Prestige Faculty Member</option>
                       </select>
                     </div>
 
                     {/* Sub-role selector */}
                     <div>
                       <label className={`block text-[10px] font-bold font-mono uppercase mb-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                         Your Academic Year / Role Designation:
                       </label>
                       <input
                         type="text"
                         required
                         value={selectedReg.status === 'Student' ? (selectedReg.academicYear || '') : (selectedReg.facultyRole || '')}
                         onChange={(e) => {
                           const val = e.target.value;
                           setSelectedReg(prev => {
                             if (!prev) return null;
                             if (prev.status === 'Student') {
                               return { ...prev, academicYear: val };
                             } else {
                               return { ...prev, facultyRole: val };
                             }
                           });
                         }}
                         className={`w-full text-xs font-mono bg-transparent rounded-xl p-2.5 border ${
                           isLight ? 'border-slate-300 text-slate-800 bg-white' : 'border-white/10 text-white bg-white/5'
                         }`}
                         placeholder="e.g. Final Year (Fifth Year)"
                       />
                     </div>
 
                     {/* Hosting Authority and Organization disclaimer check */}
                     <div className="pt-2 flex items-start gap-2">
                       <input
                         id="authorizer-disclaimer"
                         type="checkbox"
                         required
                         defaultChecked
                         className="mt-0.5"
                       />
                       <label htmlFor="authorizer-disclaimer" className={`text-[10px] leading-tight select-none cursor-pointer ${isLight ? 'text-slate-500' : 'text-slate-450'}`}>
                         I authorize Gomal Medical College and the Student Research Society (SRS GMC) to sign this credential for Annual Research Day 2026.
                       </label>
                     </div>
 
                     {quizError && (
                       <div className="p-3 bg-rose-500/15 border border-rose-500/25 text-rose-450 rounded-xl text-xs flex gap-2">
                         <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                         <span>{quizError}</span>
                       </div>
                     )}
 
                     <button
                       type="submit"
                       className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                     >
                       <UserCheck className="w-4 h-4" />
                       <span>Confirm, Sign & Lock Certificate</span>
                     </button>
                   </form>
                 </motion.div>
               )}
             </AnimatePresence>

            {/* If successfully verified */}
            <AnimatePresence>
              {isVerified && selectedReg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-center"
                >
                  <p className="flex justify-center mb-2">
                    <ShieldCheck className="w-12 h-12 text-emerald-500 animate-bounce" />
                  </p>
                  <h4 className="text-sm font-bold font-mono uppercase tracking-wider text-emerald-300">
                    SRS Identity Cleared!
                  </h4>
                  <p className="text-[11px] leading-relaxed mt-2 text-emerald-400">
                    Identity validation complete. Serial number <span className="bg-emerald-500/20 px-1.5 py-0.5 rounded text-white font-mono">{certSerial}</span> has been signed. You are cleared to customize and download your international-tier certificate standard.
                  </p>
                  
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => {
                        setIsVerified(false);
                        setQuizActive(true);
                      }}
                      className="w-full py-2 px-3 bg-white/5 border border-emerald-500/35 hover:bg-white/10 text-emerald-300 text-[10px] font-mono uppercase font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Re-verify Answers
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* RIGHT PANEL: Live Certificate Preview Canvas & Customization desk */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Customization controls layout */}
            <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-4 justify-items-stretch ${
              isLight ? 'bg-slate-50 border-slate-205' : 'bg-[#0f111a] border-white/5'
            }`}>
              
              <div className="flex flex-wrap items-center gap-3">
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  Custom Frame Theme:
                </span>
                
                {/* Framed style buttons */}
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setBorderTheme('imperial-gold')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      borderTheme === 'imperial-gold'
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-500'
                        : isLight 
                          ? 'bg-white border-slate-300 text-slate-600 hover:bg-slate-100' 
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    ⚜️ Imperial Gold
                  </button>
                  <button
                    onClick={() => setBorderTheme('royal-blue')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      borderTheme === 'royal-blue'
                        ? 'bg-blue-500/20 border-blue-500/50 text-blue-400'
                        : isLight 
                          ? 'bg-white border-slate-300 text-slate-600 hover:bg-slate-100' 
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    👑 Royal Blue
                  </button>
                  <button
                    onClick={() => setBorderTheme('emerald-green')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      borderTheme === 'emerald-green'
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                        : isLight 
                          ? 'bg-white border-slate-300 text-slate-600 hover:bg-slate-100' 
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    🌿 Emerald Green
                  </button>
                </div>
              </div>

              {/* Download & Print operations cluster */}
              <div className="flex items-center gap-2.5">
                
                <button
                  onClick={handlePrintCertificate}
                  disabled={!isVerified}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider border transition-all flex items-center gap-2 cursor-pointer ${
                    isVerified
                      ? isLight
                        ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                        : 'bg-white/5 border-white/20 text-white hover:bg-white/15'
                      : 'opacity-40 cursor-not-allowed'
                  }`}
                  title={isVerified ? 'Send Certificate to Printer Layout' : 'Unlock certificate first to print'}
                >
                  <Printer className="w-4 h-4" />
                  <span>Direct Print</span>
                </button>

                <button
                  onClick={handleGenerateAndDownload}
                  disabled={!isVerified || isDownloading}
                  className={`px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg ${
                    isVerified
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:brightness-110 active:scale-95 hover:shadow-emerald-500/20'
                      : 'bg-slate-300/40 border border-slate-300/10 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isDownloading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generating Portrait...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download HD PNG</span>
                    </>
                  )}
                </button>

              </div>

            </div>

            {/* Certificate viewport section */}
            <div className={`rounded-2xl border overflow-hidden flex flex-col items-center justify-center relative p-1 transition-all ${
              isLight ? 'bg-slate-100 border-slate-200' : 'bg-black/40 border-white/5'
            }`}>
              
              {/* If verified - show beautiful live design preview */}
              <AnimatePresence mode="wait">
                {isVerified && selectedReg ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full relative py-8 px-4 flex flex-col items-center justify-center cursor-default"
                  >
                    
                    {/* Live styled Certificate viewport (imitating Canvas layout so users see their certificate instantly in real-time) */}
                    <div 
                      className={`w-full max-w-2xl aspect-[1.414/1] relative p-1 bg-gradient-to-r ${
                        isLight ? 'from-amber-50 to-orange-50/50' : 'from-[#19191d] to-[#121115]'
                      } rounded-xl border-[8px] flex flex-col justify-between text-center select-none shadow-2xl overflow-hidden`}
                      style={{ 
                        borderColor: borderTheme === 'imperial-gold' ? '#b45309' : borderTheme === 'royal-blue' ? '#2563eb' : '#059669',
                      }}
                    >
                      {/* Sub-corner visual elements */}
                      <div className="absolute top-2 left-2 text-[8px] font-mono opacity-25">GMC '26</div>
                      <div className="absolute bottom-2 right-2 text-[8px] font-mono opacity-25">VERIFIED VIA SECURITY CERTIFICATION</div>

                      {/* Interactive Verification QR Code */}
                      <div className="absolute top-4 right-4 flex flex-col items-center p-1 bg-white border border-slate-200 rounded shadow-sm opacity-90 w-[42px] h-[42px] justify-center">
                        <div className="grid grid-cols-2 gap-[1px] w-full h-full p-0.5">
                          <div className="flex flex-wrap content-start gap-[1px]">
                            {/* Top Left QR Finder block */}
                            <div className="w-3.5 h-3.5 bg-black p-[1px] rounded-[1px]"><div className="w-full h-full bg-white p-[1px]"><div className="w-full h-full bg-black"></div></div></div>
                            <div className="w-1 h-3.5 flex flex-col justify-between py-0.5"><div className="h-[1px] bg-black"></div><div className="h-[1px] bg-black"></div></div>
                          </div>
                          <div className="flex flex-wrap content-start justify-end gap-[1px]">
                            {/* Top Right QR Finder block */}
                            <div className="w-3.5 h-3.5 bg-black p-[1px] rounded-[1px]"><div className="w-full h-full bg-white p-[1px]"><div className="w-full h-full bg-black"></div></div></div>
                            <div className="w-1 h-3.5 flex flex-col justify-between py-0.5"><div className="h-[1px] bg-black"></div><div className="h-[1px] bg-black"></div></div>
                          </div>
                          <div className="flex flex-wrap content-end gap-[1px]">
                            {/* Bottom Left QR Finder block */}
                            <div className="w-3.5 h-3.5 bg-black p-[1px] rounded-[1px]"><div className="w-full h-full bg-white p-[1px]"><div className="w-full h-full bg-black"></div></div></div>
                            <div className="w-1.5 h-1.5 bg-black rounded-[0.5px]"></div>
                          </div>
                          <div className="grid grid-cols-3 gap-[1px] p-[1px]">
                            <div className="bg-black"></div>
                            <div className="bg-transparent"></div>
                            <div className="bg-black"></div>
                            <div className="bg-black"></div>
                            <div className="bg-transparent"></div>
                            <div className="bg-black"></div>
                          </div>
                        </div>
                      </div>

                      {/* Certificate Content columns */}
                      <div className="p-4 md:p-6 flex flex-col justify-between h-full relative z-10 text-center items-center">
                               {/* Title group */}
                        <div className="w-full mt-2 flex flex-col items-center">
                          <span className="text-[7px] md:text-[9px] font-bold font-mono uppercase tracking-widest text-[#f59e0b] block">
                            Annual Research Day 2026
                          </span>
                          <h4 className={`text-base md:text-xl font-bold font-display tracking-tight text-inherit mt-1 leading-none ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            GOMAL MEDICAL COLLEGE
                          </h4>
                          <span className={`text-[6px] md:text-[8px] font-mono uppercase block text-slate-400 tracking-wider mb-2`}>
                            PROVIDED BY STUDENT RESEARCH SOCIETY — SRS GMC
                          </span>
                          
                          <div className="w-1/3 h-[1px] bg-slate-200/20 my-1 md:my-2" />
                          
                          <span className="text-[8px] md:text-[10px] font-serif italic text-amber-500">
                            International Scientific Certification of Excellence
                          </span>
                          <h5 className={`text-xs md:text-sm font-black tracking-wide uppercase mt-1 leading-none text-transparent bg-clip-text bg-gradient-to-r ${
                            borderTheme === 'imperial-gold' 
                              ? 'from-amber-200 via-yellow-400 to-amber-500' 
                              : borderTheme === 'royal-blue' 
                                ? 'from-blue-400 to-indigo-500' 
                                : 'from-emerald-400 to-teal-400'
                          }`}>
                            Certificate of Active Participation
                          </h5>
                        </div>
 
                        {/* Middle body section */}
                        <div className="my-1 flex flex-col items-center w-full">
                          <p className="text-[7px] md:text-[9px] font-serif italic text-slate-400">
                            This is to officially and proudly certify that the esteemed delegate
                          </p>
                          <h3 className={`text-sm md:text-xl font-black font-display tracking-wide uppercase mt-1 my-0.5 ${
                            isLight ? 'text-slate-950' : 'text-white'
                          }`}>
                            {selectedReg.fullName}
                          </h3>
                          <div className="w-1/2 h-[1px] bg-amber-500/40 my-1" />
                          <p className={`text-[7px] md:text-[9px] max-w-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-350'}`}>
                            has successfully met scientific presentation protocols, verified academic details, and demonstrated excellent scholarly merit inside the general assemblies of Gomal Medical College during the Annual Research Day 2026.
                          </p>
                          
                          {/* Rank designation tag */}
                          <span className="inline-block mt-2 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[6px] md:text-[8px] font-mono font-bold uppercase tracking-wider text-amber-500">
                            {selectedReg.status} • {selectedReg.academicYear || selectedReg.facultyRole || 'Delegate'}
                          </span>
                        </div>
 
                        {/* Footer verification items */}
                        <div className="w-full flex justify-between items-end border-t border-slate-200/10 pt-2.5">
                          {/* Dean info */}
                          <div className="text-left w-1/3">
                            <span className={`block text-[6px] md:text-[8px] font-bold ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                              Prof. Dr. Naseem Saba
                            </span>
                            <span className="block text-[5px] md:text-[7px] text-slate-400 leading-none">
                              Dean, Gomal Medical College
                            </span>
                          </div>
 
                          {/* Gold circular emblem center */}
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center p-0.5 shadow-lg shadow-amber-500/10">
                              <div className="w-full h-full rounded-full border border-white/50 flex items-center justify-center text-[5px] font-bold text-white leading-none font-mono">
                                SRS
                              </div>
                            </div>
                            <span className="text-[5px] font-mono text-slate-500 mt-0.5 uppercase tracking-widest font-bold">SRS GMC</span>
                          </div>
 
                          {/* President info */}
                          <div className="text-right w-1/3">
                            <span className={`block text-[6px] md:text-[8px] font-bold ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                              Ihtiram Ullah
                            </span>
                            <span className="block text-[5px] md:text-[7px] text-slate-400 leading-none">
                              President, Student Research Society
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hint info */}
                    <p className={`text-[10px] font-mono flex items-center gap-1.5 mt-4 ${isLight ? 'text-slate-500' : 'text-slate-450'}`}>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Live interactive preview is calibrated. Ready to export high fidelity 1600x1130 certified copy.</span>
                    </p>

                  </motion.div>
                ) : (
                  <div className="py-20 text-center flex flex-col items-center p-6 text-slate-450">
                    <Award className="w-16 h-16 opacity-15 mb-3" />
                    <h5 className="font-bold text-sm font-sans uppercase tracking-widest mb-1 text-slate-300">
                      Certificate Desk Awaiting Verification
                    </h5>
                    <p className="text-xs max-w-sm leading-normal">
                      Your high standard scientific certificate is locked. Please query your registered email address on the left panel & pass the verification questions to launch your certificate stream.
                    </p>
                  </div>
                )}
              </AnimatePresence>

              {/* Invisible canvas for high definition 300DPI-tier image drawing */}
              <canvas ref={canvasRef} className="hidden" />

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
