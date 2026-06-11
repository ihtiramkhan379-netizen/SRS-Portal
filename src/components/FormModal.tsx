import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Send, UploadCloud, CheckCircle, FileText, Video, 
  Clipboard, Sparkles, User, AlertTriangle, ArrowRight, Download, Printer 
} from 'lucide-react';
import { SubmissionType, RegistrationData, AbstractData, PosterData, VideoData, SubmissionItem } from '../types';
import BoardingPass from './BoardingPass';

interface FormModalProps {
  type: SubmissionType | null;
  onClose: () => void;
  onSuccess: () => void;
  theme: 'deep' | 'light';
}

export default function FormModal({ type, onClose, onSuccess, theme }: FormModalProps) {
  const isLight = theme === 'light';
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [regStep, setRegStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isDragging, setIsDragging] = useState(false);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [recentItem, setRecentItem] = useState<SubmissionItem | null>(null);

  // Custom states matching types.ts
  const [regData, setRegData] = useState<RegistrationData>({
    fullName: '',
    email: '',
    institution: 'Gomal Medical College',
    status: 'Student',
    academicYear: '1st Year',
    facultyRole: '',
    phoneNumber: '',
    receiptFilename: '',
  });

  const [absData, setAbsData] = useState<AbstractData>({
    title: '',
    authors: '',
    presentingAuthor: '',
    department: 'Basic Sciences',
    abstractText: '',
    pptFilename: '',
  });

  const [posData, setPosData] = useState<PosterData>({
    title: '',
    presentingAuthor: '',
    posterCategory: 'Clinical Research',
    filename: '',
  });

  const [vidData, setVidData] = useState<VideoData>({
    title: '',
    presenter: '',
    duration: 'Under 2 Minutes',
    videoLink: '',
    filename: '',
  });

  useEffect(() => {
    if (type) {
      document.body.style.overflow = 'hidden';
      setRegStep(1);
      setAttachedFile(null);
      setErrors({});
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [type]);

  if (!type) return null;

  // Handle Drag Events for File Drop Zones
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndAttachFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndAttachFile(e.target.files[0]);
    }
  };

  const validateAndAttachFile = (file: File) => {
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.file;
      return copy;
    });

    const ext = file.name.split('.').pop()?.toLowerCase();

    if (type === 'registration') {
      const allowedExts = ['pdf', 'png', 'jpg', 'jpeg'];
      if (!ext || !allowedExts.includes(ext)) {
        setErrors((prev) => ({ ...prev, file: 'Invalid payment proof. Please attach a PDF, PNG, or JPG receipt file.' }));
        return;
      }
    } else if (type === 'abstract') {
      const allowedExts = ['ppt', 'pptx'];
      if (!ext || !allowedExts.includes(ext)) {
        setErrors((prev) => ({ ...prev, file: 'PPT format required. Abstract presentation must be in .ppt or .pptx format.' }));
        return;
      }
    } else if (type === 'poster') {
      const allowedExts = ['pdf', 'png', 'jpg', 'jpeg'];
      if (!ext || !allowedExts.includes(ext)) {
        setErrors((prev) => ({ ...prev, file: 'Invalid poster file. Please attach a PDF, PNG, or JPG.' }));
        return;
      }
    } else if (type === 'video') {
      const allowedExts = ['mp4', 'mov', 'avi', 'mkv'];
      if (!ext || !allowedExts.includes(ext)) {
        setErrors((prev) => ({ ...prev, file: 'Invalid format. Please attach an MP4, MOV, or AVI video.' }));
        return;
      }
    }

    if (file.size > 25 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, file: 'File size exceeds premium 25MB limit.' }));
      return;
    }

    setAttachedFile(file);

    // Bind filename back to the respective form state
    if (type === 'registration') {
      setRegData((prev) => ({ ...prev, receiptFilename: file.name }));
    } else if (type === 'abstract') {
      setAbsData((prev) => ({ ...prev, pptFilename: file.name }));
    } else if (type === 'poster') {
      setPosData((prev) => ({ ...prev, filename: file.name }));
    } else if (type === 'video') {
      setVidData((prev) => ({ ...prev, filename: file.name }));
    }
  };

  const validateStep = (step: number): boolean => {
    const tempErrors: Record<string, string> = {};
    if (step === 1) {
      if (!regData.fullName.trim()) tempErrors.fullName = 'Full Name is required.';
      if (!regData.email.trim()) {
        tempErrors.email = 'Email address is required.';
      } else if (!/\S+@\S+\.\S+/.test(regData.email)) {
        tempErrors.email = 'Please enter a valid email address.';
      }
      if (!regData.institution.trim()) tempErrors.institution = 'Institution is required.';
      if (!regData.phoneNumber.trim()) {
        tempErrors.phoneNumber = 'Active mobile contact is required.';
      } else if (regData.phoneNumber.length < 8) {
        tempErrors.phoneNumber = 'Please enter a valid active contact sequence.';
      }
    } else if (step === 2) {
      if (regData.status === 'Student') {
        if (!regData.academicYear) tempErrors.academicYear = 'Kindly choose your Student Class Year.';
      } else {
        if (!regData.facultyRole) tempErrors.facultyRole = 'Kindly specify your Faculty Designation.';
      }
    } else if (step === 3) {
      if (!attachedFile) {
        tempErrors.file = 'Registration payment receipt proof is required.';
      }
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};

    if (type === 'registration') {
      if (!regData.fullName.trim()) tempErrors.fullName = 'Full Name is required.';
      if (!regData.email.trim()) {
        tempErrors.email = 'Email address is required.';
      } else if (!/\S+@\S+\.\S+/.test(regData.email)) {
        tempErrors.email = 'Please enter a valid email address.';
      }
      if (!regData.institution.trim()) tempErrors.institution = 'Institution is required.';
      
      if (regData.status === 'Student') {
        if (!regData.academicYear) tempErrors.academicYear = 'Kindly choose your Student Class Year.';
      } else {
        if (!regData.facultyRole) tempErrors.facultyRole = 'Kindly specify your Faculty Designation.';
      }

      if (!regData.phoneNumber.trim()) {
        tempErrors.phoneNumber = 'Active mobile contact is required.';
      } else if (regData.phoneNumber.length < 8) {
        tempErrors.phoneNumber = 'Please enter a valid active contact sequence.';
      }

      if (!attachedFile) {
        tempErrors.file = 'Registration payment receipt template file is required.';
      }
    }

    if (type === 'abstract') {
      if (!absData.title.trim()) tempErrors.title = 'Research title is required.';
      if (!absData.presentingAuthor.trim()) tempErrors.presentingAuthor = 'Presenting Author is required.';
      if (!absData.authors.trim()) tempErrors.authors = 'Specify at least one relative core/co-author.';
      if (!absData.department) tempErrors.department = 'Medical Specialty / department is required.';
      if (!absData.abstractText.trim()) {
        tempErrors.abstractText = 'Scientific abstract summary text is required.';
      } else if (absData.abstractText.trim().length < 80) {
        tempErrors.abstractText = `Minimum 80 characters required. Currently at ${absData.abstractText.length} chars.`;
      }
      if (!attachedFile) {
        tempErrors.file = 'Scientific Abstract PowerPoint slide (.ppt/.pptx) is required.';
      }
    }

    if (type === 'poster') {
      if (!posData.title.trim()) tempErrors.title = 'Poster title is required.';
      if (!posData.presentingAuthor.trim()) tempErrors.presentingAuthor = 'Author is required.';
      if (!attachedFile) tempErrors.file = 'Please attach your scientific digital poster file.';
    }

    if (type === 'video') {
      if (!vidData.title.trim()) tempErrors.title = 'Pitch video title is required.';
      if (!vidData.presenter.trim()) tempErrors.presenter = 'Presenter name is required.';
      if (!vidData.duration) tempErrors.duration = 'Estimate pitch duration category.';
      if (!attachedFile && !vidData.videoLink?.trim()) {
        tempErrors.file = 'Either attach a digital pitch clip OR specify a research drive link.';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const submissions: SubmissionItem[] = JSON.parse(localStorage.getItem('gmc_submissions') || '[]');

    let details: any = {};
    if (type === 'registration') {
      details = {
        ...regData,
        receiptFilename: attachedFile?.name || 'receipt.png'
      };
    } else if (type === 'abstract') {
      details = {
        ...absData,
        pptFilename: attachedFile?.name || 'submission.pptx'
      };
    } else if (type === 'poster') {
      details = {
        ...posData,
        filename: attachedFile?.name || ''
      };
    } else if (type === 'video') {
      details = {
        ...vidData,
        filename: attachedFile?.name || '',
        videoLink: vidData.videoLink || ''
      };
    }

    const newItem: SubmissionItem = {
      id: Math.random().toString(36).substring(2, 9).toUpperCase(),
      type: type,
      submittedAt: new Date().toLocaleString(),
      details: details
    };

    submissions.push(newItem);
    localStorage.setItem('gmc_submissions', JSON.stringify(submissions));

    // Store recent submission to display inside dynamic BoardingPass
    setRecentItem(newItem);
    setIsSubmitted(true);
  };

  const handleFinish = () => {
    onSuccess();
    setIsSubmitted(false);
    onClose();
  };

  const getFormTitle = () => {
    switch (type) {
      case 'registration': return 'Academic Seat Registration';
      case 'abstract': return 'Abstract & PPT Submission';
      case 'poster': return 'Scientific Poster Board File';
      case 'video': return 'Interactive Video Submission';
      default: return 'Gomal Research Submission';
    }
  };

  const getThemeColorClass = () => {
    switch (type) {
      case 'registration': return 'border-orange-500/30' + (isLight ? ' bg-gradient-to-r from-orange-500/5 to-amber-500/5' : ' bg-gradient-to-r from-orange-500/10 to-rose-500/5');
      case 'abstract': return 'border-purple-500/30' + (isLight ? ' bg-gradient-to-r from-purple-500/5 to-indigo-500/5' : ' bg-gradient-to-r from-purple-500/10 to-indigo-500/5');
      case 'poster': return 'border-teal-500/30' + (isLight ? ' bg-gradient-to-r from-teal-500/5 to-emerald-500/5' : ' bg-gradient-to-r from-teal-500/10 to-emerald-500/5');
      case 'video': return 'border-rose-500/30' + (isLight ? ' bg-gradient-to-r from-rose-500/5 to-pink-500/5' : ' bg-gradient-to-r from-rose-500/10 to-pink-500/5');
      default: return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
      />

      {/* Slide-out modal container */}
      <motion.div
        initial={{ x: '100% ' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 220 }}
        className={`relative w-full ${isSubmitted ? 'max-w-2xl sm:max-w-3xl animate-fade-in' : 'max-w-xl'} h-full shadow-2xl flex flex-col justify-between z-30 transition-all duration-500 ease-in-out border-l ${
          isLight 
            ? 'bg-[#f8fafc]/98 text-slate-800 border-slate-250' 
            : 'bg-[#090b14]/96 text-white border-white/10'
        }`}
      >
        {/* Header container */}
        <div className={`p-6 border-b flex items-center justify-between transition-all duration-500 ${
          isLight ? 'border-slate-200' : 'border-white/5'
        } ${getThemeColorClass()}`}>
          <div className="flex items-center gap-3">
            {type === 'registration' && <User className="w-5 h-5 text-orange-500" />}
            {type === 'abstract' && <FileText className="w-5 h-5 text-purple-500" />}
            {type === 'poster' && <Clipboard className="w-5 h-5 text-teal-500" />}
            {type === 'video' && <Video className="w-5 h-5 text-rose-500" />}
            <div>
              <h3 className={`text-xl font-bold font-display leading-tight ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}>
                {getFormTitle()}
              </h3>
              <p className={`text-[10px] font-mono uppercase tracking-wider mt-0.5 ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Annual Research Day &copy; 2026
              </p>
            </div>
          </div>
          <button 
            type="button" 
            onClick={onClose} 
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              isLight ? 'hover:bg-slate-200 text-slate-400 hover:text-slate-800' : 'hover:bg-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body - scrollable */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="form"
                onSubmit={handleSubmit} 
                className="space-y-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Form header message */}
                <div className={`text-xs p-4 rounded-xl leading-relaxed flex gap-2 border ${
                  isLight 
                    ? 'bg-indigo-50/70 border-indigo-100 text-slate-650' 
                    : 'bg-indigo-500/10 border-indigo-550/20 text-slate-300'
                }`}>
                  <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                  <span>
                    Provide authentic details. Upon validation, your official academic boarding pass is automatically generated and linked below.
                  </span>
                </div>

                {/* Visual Progress Stepper for Registration */}
                {type === 'registration' && (
                  <div className="flex items-center justify-between px-2 py-3 border-b border-dashed border-slate-200/60 dark:border-white/5 mb-6">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                        regStep >= 1 ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                      }`}>
                        1
                      </div>
                      <span className={`text-[10px] uppercase font-mono font-bold tracking-wider ${regStep === 1 ? 'text-orange-500 dark:text-orange-400' : 'text-slate-400'}`}>Profile</span>
                    </div>
                    <div className={`flex-1 h-[2px] mx-3 transition-colors duration-300 ${regStep >= 2 ? 'bg-orange-500' : 'bg-slate-200 dark:bg-white/10'}`} />
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                        regStep >= 2 ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                      }`}>
                        2
                      </div>
                      <span className={`text-[10px] uppercase font-mono font-bold tracking-wider ${regStep === 2 ? 'text-orange-500 dark:text-orange-400' : 'text-slate-400'}`}>Status</span>
                    </div>
                    <div className={`flex-1 h-[2px] mx-3 transition-colors duration-300 ${regStep >= 3 ? 'bg-orange-500' : 'bg-slate-200 dark:bg-white/10'}`} />
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                        regStep >= 3 ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                      }`}>
                        3
                      </div>
                      <span className={`text-[10px] uppercase font-mono font-bold tracking-wider ${regStep === 3 ? 'text-orange-500 dark:text-orange-400' : 'text-slate-400'}`}>Upload</span>
                    </div>
                  </div>
                )}

                {/* FIELDS RENDER PER TYPE */}
                {type === 'registration' && (
                  <AnimatePresence mode="wait">
                    {regStep === 1 && (
                      <motion.div
                        key="reg-step-1"
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="space-y-4"
                      >
                        <div className="space-y-1.5 ">
                          <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Full Name</label>
                          <input
                            type="text"
                            value={regData.fullName}
                            onChange={(e) => setRegData({ ...regData, fullName: e.target.value })}
                            placeholder="e.g., Prof. Dr. Hamza Malik"
                            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 text-sm ${
                              isLight 
                                ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                                : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                            }`}
                          />
                          {errors.fullName && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.fullName}</label>}
                        </div>

                        <div className="space-y-1.5">
                          <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Email Address</label>
                          <input
                            type="email"
                            value={regData.email}
                            onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                            placeholder="hamza@gmc.edu.pk"
                            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 text-sm ${
                              isLight 
                                ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                                : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                            }`}
                          />
                          {errors.email && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.email}</label>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Institution</label>
                            <input
                              type="text"
                              value={regData.institution}
                              onChange={(e) => setRegData({ ...regData, institution: e.target.value })}
                              placeholder="e.g., Gomal Medical College"
                              className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 text-sm ${
                                isLight 
                                  ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                                  : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                              }`}
                            />
                            {errors.institution && <label className="text-xs text-rose-500 flex items-center gap-1">{errors.institution}</label>}
                          </div>

                          <div className="space-y-1.5">
                            <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Phone Number</label>
                            <input
                              type="text"
                              value={regData.phoneNumber}
                              onChange={(e) => setRegData({ ...regData, phoneNumber: e.target.value })}
                              placeholder="+92 3XX XXXXXXX"
                              className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 text-sm ${
                                isLight 
                                  ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                                  : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                              }`}
                            />
                            {errors.phoneNumber && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.phoneNumber}</label>}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {regStep === 2 && (
                      <motion.div
                        key="reg-step-2"
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="space-y-4"
                      >
                        {/* Status selection toggle */}
                        <div className="space-y-1.5">
                          <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Academic Category Status</label>
                          <div className="grid grid-cols-2 gap-3">
                            {(['Student', 'Faculty'] as const).map((statusOption) => (
                              <button
                                key={statusOption}
                                type="button"
                                onClick={() => {
                                  setRegData({
                                    ...regData,
                                    status: statusOption,
                                    academicYear: statusOption === 'Student' ? '1st Year' : undefined,
                                    facultyRole: statusOption === 'Faculty' ? 'Demonstrator' : undefined
                                  });
                                }}
                                className={`py-2.5 text-xs font-semibold rounded-xl border transition-all duration-200 cursor-pointer ${
                                  regData.status === statusOption
                                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 border-orange-500 text-white shadow-md shadow-orange-500/10'
                                    : isLight
                                      ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-55'
                                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                                }`}
                              >
                                {statusOption}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Conditional Year / Role Dropdowns */}
                        <AnimatePresence mode="wait">
                          {regData.status === 'Student' ? (
                            <motion.div
                              key="student"
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              className="space-y-1.5"
                            >
                              <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Academic Class Year</label>
                              <select
                                value={regData.academicYear}
                                onChange={(e) => setRegData({ ...regData, academicYear: e.target.value })}
                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 text-sm ${
                                  isLight 
                                    ? 'bg-white border-slate-200 text-slate-950' 
                                    : 'bg-[#121422] border-white/10 text-white'
                                }`}
                              >
                                <option value="1st Year" className={isLight ? 'text-slate-900' : 'bg-[#0f111e]'}>1st Year</option>
                                <option value="2nd Year" className={isLight ? 'text-slate-900' : 'bg-[#0f111e]'}>2nd Year</option>
                                <option value="3rd Year" className={isLight ? 'text-slate-900' : 'bg-[#0f111e]'}>3rd Year</option>
                                <option value="4th Year" className={isLight ? 'text-slate-900' : 'bg-[#0f111e]'}>4th Year</option>
                                <option value="Final Year (Fifth Year)" className={isLight ? 'text-slate-900' : 'bg-[#0f111e]'}>Final Year (Fifth Year)</option>
                              </select>
                              {errors.academicYear && <label className="text-xs text-rose-500 flex items-center gap-1">{errors.academicYear}</label>}
                            </motion.div>
                          ) : (
                            <motion.div
                              key="faculty"
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              className="space-y-1.5"
                            >
                              <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Faculty Designation / Role</label>
                              <select
                                value={regData.facultyRole}
                                onChange={(e) => setRegData({ ...regData, facultyRole: e.target.value })}
                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 text-sm ${
                                  isLight 
                                    ? 'bg-white border-slate-200 text-slate-955' 
                                    : 'bg-[#121422] border-white/10 text-white'
                                }`}
                              >
                                <option value="Demonstrator" className={isLight ? 'text-slate-100' : 'bg-[#0f111e]'}>Demonstrator</option>
                                <option value="Assistant Professor" className={isLight ? 'text-slate-100' : 'bg-[#0f111e]'}>Assistant Professor</option>
                                <option value="Associate Professor" className={isLight ? 'text-slate-100' : 'bg-[#0f111e]'}>Associate Professor</option>
                                <option value="Professor" className={isLight ? 'text-slate-100' : 'bg-[#0f111e]'}>Professor</option>
                                <option value="Head of Department" className={isLight ? 'text-slate-100' : 'bg-[#0f111e]'}>Head of Department</option>
                              </select>
                              {errors.facultyRole && <label className="text-xs text-rose-500 flex items-center gap-1">{errors.facultyRole}</label>}
                            </motion.div>
                          )}
                        </AnimatePresence>


                      </motion.div>
                    )}

                    {regStep === 3 && (
                      <motion.div
                        key="reg-step-3"
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="space-y-4"
                      >
                        {/* Registration Receipt File Upload Area */}
                        <div className="space-y-1.5">
                          <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Paid Payment Receipt proof (PDF/Image)</label>
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`relative border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 transition-all duration-500 cursor-pointer ${
                              isDragging 
                                ? 'border-orange-500 bg-orange-500/10' 
                                : isLight
                                  ? 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-orange-400'
                                  : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-orange-400'
                            }`}
                          >
                            <input
                              type="file"
                              accept=".pdf,.png,.jpg,.jpeg"
                              onChange={handleFileChange}
                              id="receipt-file-picker"
                              className="absolute inset-0 opacity-0 cursor-pointer z-10"
                            />
                            <UploadCloud className="w-8 h-8 mb-2 text-orange-400" />
                            {attachedFile ? (
                              <div className="text-center">
                                <p className="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 font-mono">
                                  <CheckCircle className="w-3.5 h-3.5"/> Attached receipt!
                                </p>
                                <p className={`text-[11px] font-mono mt-0.5 truncate max-w-[280px] mx-auto ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                                  {attachedFile.name} ({(attachedFile.size / (1024 * 1024)).toFixed(2)} MB)
                                </p>
                              </div>
                            ) : (
                              <div className="text-center">
                                <p className={`text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>Drag & Drop payment receipt file or browse</p>
                                <p className={`text-[9px] uppercase font-mono mt-0.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Allowed: PDF, PNG, JPG (Max 25MB)</p>
                              </div>
                            )}
                          </div>
                          {errors.file && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.file}</label>}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {type === 'abstract' && (
                  <>
                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Research Project Title</label>
                      <input
                        type="text"
                        value={absData.title}
                        onChange={(e) => setAbsData({ ...absData, title: e.target.value })}
                        placeholder="Impact of digital histopathology integration in rural diagnosis"
                        className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm ${
                          isLight 
                            ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                            : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                        }`}
                      />
                      {errors.title && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.title}</label>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Presenting Author Name</label>
                        <input
                          type="text"
                          value={absData.presentingAuthor}
                          onChange={(e) => setAbsData({ ...absData, presentingAuthor: e.target.value })}
                          placeholder="e.g., Dr. Ayesha Khan"
                          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm ${
                            isLight 
                              ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                              : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                          }`}
                        />
                        {errors.presentingAuthor && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.presentingAuthor}</label>}
                      </div>

                      <div className="space-y-1.5">
                        <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Relative Co-Authors</label>
                        <input
                          type="text"
                          value={absData.authors}
                          onChange={(e) => setAbsData({ ...absData, authors: e.target.value })}
                          placeholder="Dr. S. Khattak, Dr. F. Mahmood"
                          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm ${
                            isLight 
                              ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                              : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                          }`}
                        />
                        {errors.authors && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.authors}</label>}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Department Medical Specialty</label>
                      <select
                        value={absData.department}
                        onChange={(e) => setAbsData({ ...absData, department: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm ${
                          isLight 
                            ? 'bg-white border-slate-200 text-slate-900' 
                            : 'bg-[#121422] border-white/10 text-white'
                        }`}
                      >
                        <option value="Basic Sciences">Basic Medical Sciences</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="Histopathology / Pathology">Histopathology / Pathology</option>
                        <option value="Robotic Surgery">Robotic Surgery / Surgical Disciplines</option>
                        <option value="Community Medicine">Community Medicine & Hygiene</option>
                        <option value="Medical Informatics / AI">Medical Informatics & AI</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Abstract Summary Text (80 - 1000 Chars)</label>
                        <span className={`text-[10px] font-mono ${absData.abstractText.length < 80 ? 'text-rose-500' : 'text-emerald-500'}`}>
                          {absData.abstractText.length} / 1000 chars
                        </span>
                      </div>
                      <textarea
                        rows={4}
                        value={absData.abstractText}
                        onChange={(e) => setAbsData({ ...absData, abstractText: e.target.value })}
                        placeholder="Context - Methodology adopted - Essential diagnostic results - Primary clinical conclusion..."
                        className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm ${
                          isLight 
                            ? 'bg-white border-slate-200 text-slate-900' 
                            : 'bg-white/5 border-white/10 text-white'
                        }`}
                      />
                      {errors.abstractText && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.abstractText}</label>}
                    </div>

                    {/* Scientific Slide Presentation file (PowerPoint Format Only) */}
                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Abstract PowerPoint Presentation (.ppt/.pptx)</label>
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 transition-all duration-500 cursor-pointer ${
                          isDragging 
                            ? 'border-purple-500 bg-purple-500/10' 
                            : isLight
                              ? 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-purple-400'
                              : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-purple-400'
                        }`}
                      >
                        <input
                          type="file"
                          accept=".ppt,.pptx"
                          onChange={handleFileChange}
                          id="abstract-ppt-picker"
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <UploadCloud className="w-8 h-8 mb-2 text-purple-400" />
                        {attachedFile ? (
                          <div className="text-center">
                            <p className="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 font-mono">
                              <CheckCircle className="w-3.5 h-3.5"/> PPT slide attached!
                            </p>
                            <p className={`text-[11px] font-mono mt-0.5 truncate max-w-[280px] mx-auto ${isLight ? 'text-slate-600' : 'text-slate-305'}`}>
                              {attachedFile.name} ({(attachedFile.size / (1024 * 1024)).toFixed(2)} MB)
                            </p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <p className={`text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>Drag & Drop presentation slides or browse</p>
                            <p className={`text-[9px] uppercase font-mono mt-0.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Allowed: Powerpoint format .ppt, .pptx only (Max 25MB)</p>
                          </div>
                        )}
                      </div>
                      {errors.file && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.file}</label>}
                    </div>
                  </>
                )}

                {/* POSTER FORM */}
                {type === 'poster' && (
                  <>
                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Poster Title</label>
                      <input
                        type="text"
                        value={posData.title}
                        onChange={(e) => setPosData({ ...posData, title: e.target.value })}
                        placeholder="Comparative study of valvular repair metrics"
                        className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm ${
                          isLight 
                            ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                            : 'bg-white/5 border-white/10 text-white placeholder:text-slate-550'
                        }`}
                      />
                      {errors.title && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.title}</label>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Presenting Author</label>
                        <input
                          type="text"
                          value={posData.presentingAuthor}
                          onChange={(e) => setPosData({ ...posData, presentingAuthor: e.target.value })}
                          placeholder="e.g., Dr. Zainab S."
                          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm ${
                            isLight 
                              ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                              : 'bg-white/5 border-white/10 text-white placeholder:text-slate-555'
                          }`}
                        />
                        {errors.presentingAuthor && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.presentingAuthor}</label>}
                      </div>

                      <div className="space-y-1.5">
                        <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Poster Category</label>
                        <select
                          value={posData.posterCategory}
                          onChange={(e) => setPosData({ ...posData, posterCategory: e.target.value })}
                          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm ${
                            isLight 
                              ? 'bg-white border-slate-200 text-slate-900' 
                              : 'bg-[#121422] border-white/10 text-white'
                          }`}
                        >
                          <option value="Clinical Research">Clinical Research</option>
                          <option value="Basic Science Trial">Basic Medical Science Trial</option>
                          <option value="Case Report Portfolio">Case Report Portfolio</option>
                          <option value="Technological Integration">Technological Integration</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Poster Layout File (PDF/Image)</label>
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 transition-all duration-500 cursor-pointer ${
                          isDragging 
                            ? 'border-teal-500 bg-teal-500/10' 
                            : isLight
                              ? 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-teal-400'
                              : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-teal-400'
                        }`}
                      >
                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg"
                          onChange={handleFileChange}
                          id="poster-file-picker"
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <UploadCloud className="w-8 h-8 mb-2 text-teal-405" />
                        {attachedFile ? (
                          <div className="text-center">
                            <p className="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 font-mono">
                              <CheckCircle className="w-3.5 h-3.5"/> Digital poster attached!
                            </p>
                            <p className={`text-[11px] font-mono mt-0.5 truncate max-w-[280px] mx-auto ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                              {attachedFile.name} ({(attachedFile.size / (1024 * 1024)).toFixed(2)} MB)
                            </p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <p className={`text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>Drag & Drop digital poster layout file</p>
                            <p className={`text-[9px] uppercase font-mono mt-0.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Allowed: PDF, PNG, JPG (Max 25MB)</p>
                          </div>
                        )}
                      </div>
                      {errors.file && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.file}</label>}
                    </div>
                  </>
                )}

                {/* VIDEO PITCH FORM */}
                {type === 'video' && (
                  <>
                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Video Pitch Title</label>
                      <input
                        type="text"
                        value={vidData.title}
                        onChange={(e) => setVidData({ ...vidData, title: e.target.value })}
                        placeholder="e.g., Audio-guided ECG AI implementation pipeline"
                        className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 text-sm ${
                          isLight 
                            ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                            : 'bg-white/5 border-white/10 text-white placeholder:text-slate-500'
                        }`}
                      />
                      {errors.title && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.title}</label>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Pitch Presenter</label>
                        <input
                          type="text"
                          value={vidData.presenter}
                          onChange={(e) => setVidData({ ...vidData, presenter: e.target.value })}
                          placeholder="e.g., Dr. Faisal Chaudhry"
                          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 text-sm ${
                            isLight 
                              ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400' 
                              : 'bg-white/5 border-white/10 text-white placeholder:text-slate-500'
                          }`}
                        />
                        {errors.presenter && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.presenter}</label>}
                      </div>

                      <div className="space-y-1.5">
                        <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Clip Duration</label>
                        <select
                          value={vidData.duration}
                          onChange={(e) => setVidData({ ...vidData, duration: e.target.value })}
                          className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 text-sm ${
                            isLight 
                              ? 'bg-white border-slate-200 text-slate-900' 
                              : 'bg-[#121422] border-white/10 text-white'
                          }`}
                        >
                          <option value="Under 2 Minutes">Rapid Pitch (Under 2 Mins)</option>
                          <option value="2 to 3 Minutes">Standard Pitch (2-3 Mins)</option>
                          <option value="3 to 5 Minutes">Extended Presentation (3-5 Mins)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Video URL Links (e.g. YouTube / GDrive)</label>
                      <input
                        type="url"
                        value={vidData.videoLink}
                        onChange={(e) => setVidData({ ...vidData, videoLink: e.target.value })}
                        placeholder="https://drive.google.com/file/... link"
                        className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 text-sm ${
                          isLight 
                            ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-405' 
                            : 'bg-white/5 border-white/10 text-white placeholder:text-slate-500'
                        }`}
                      />
                    </div>

                    <p className={`text-center font-mono text-[9px] uppercase ${isLight ? 'text-slate-450' : 'text-slate-500'}`}>- OR -</p>

                    <div className="space-y-1.5">
                      <label className={`block text-xs font-semibold uppercase tracking-widest font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Upload raw presentation video clip</label>
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 transition-all duration-500 cursor-pointer ${
                          isDragging 
                            ? 'border-rose-500 bg-rose-500/10' 
                            : isLight
                              ? 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-rose-400'
                              : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-rose-400'
                        }`}
                      >
                        <input
                          type="file"
                          accept=".mp4,.mov,.avi"
                          onChange={handleFileChange}
                          id="video-ppt-picker"
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <UploadCloud className="w-8 h-8 mb-2 text-rose-505" />
                        {attachedFile ? (
                          <div className="text-center">
                            <p className="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1 font-mono">
                              <CheckCircle className="w-3.5 h-3.5"/> Video file linked!
                            </p>
                            <p className={`text-[11px] font-mono mt-0.5 truncate max-w-[280px] mx-auto ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                              {attachedFile.name} ({(attachedFile.size / (1024 * 1024)).toFixed(2)} MB)
                            </p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <p className={`text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>Drag & Drop RAW presentation mp4/mov</p>
                            <p className={`text-[9px] uppercase font-mono mt-0.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Allowed: MP4, MOV, AVI (Max 25MB)</p>
                          </div>
                        )}
                      </div>
                      {errors.file && <label className="text-xs text-rose-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5"/>{errors.file}</label>}
                    </div>
                  </>
                )}

                {/* Footer action button */}
                <div className={`pt-4 border-t flex items-center justify-end gap-3 transition-colors duration-500 ${
                  isLight ? 'border-slate-200' : 'border-white/5'
                }`}>
                  {type === 'registration' ? (
                    <>
                      {regStep > 1 && (
                        <button
                          type="button"
                          onClick={() => setRegStep((prev) => Math.max(1, prev - 1))}
                          className={`px-5 py-2.5 rounded-xl text-[10px] font-semibold font-mono uppercase transition-colors cursor-pointer ${
                            isLight 
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' 
                              : 'bg-white/5 hover:bg-white/10 text-slate-300'
                          }`}
                        >
                          Back
                        </button>
                      )}
                      
                      {regStep < 3 ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (validateStep(regStep)) {
                              setRegStep((prev) => Math.min(3, prev + 1));
                            }
                          }}
                          className="px-6 py-2.5 rounded-xl text-[10px] font-semibold font-mono uppercase text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/10 flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                        >
                          Next Step <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-xl text-[10px] font-semibold font-mono uppercase text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/10 flex items-center gap-2 transition-all duration-300 cursor-pointer"
                        >
                          Submit Entry <Send className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={onClose}
                        className={`px-5 py-2.5 rounded-xl text-[10px] font-semibold font-mono uppercase transition-colors cursor-pointer ${
                          isLight 
                            ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' 
                            : 'bg-white/5 hover:bg-white/10 text-slate-300'
                        }`}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className={`px-6 py-2.5 rounded-xl text-[10px] font-semibold font-mono uppercase text-white shadow-lg flex items-center gap-2 transition-all duration-300 cursor-pointer ${
                          type === 'abstract' ? 'bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 shadow-purple-500/10' :
                          type === 'poster' ? 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 shadow-teal-500/10' :
                          'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 shadow-rose-500/10'
                        }`}
                      >
                        Submit Entry <Send className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </motion.form>
            ) : (
              /* High-fidelity custom animated BoardingPass showcase screen */
              <motion.div 
                key="success"
                className="h-full flex flex-col items-center justify-start text-center py-4 px-1"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* SVG path check drawing */}
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 shadow-inner relative shrink-0">
                  <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-md animate-pulse" />
                  <svg className="w-8 h-8 text-emerald-500 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <h4 className={`text-2xl font-black font-display tracking-tight leading-none ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  Academic Pass Processed!
                </h4>
                <p className={`text-xs mt-1.5 max-w-[340px] mx-auto mb-6 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                  Your registration is successfully processed. Below is your generated official boarding pass pass code.
                </p>

                {/* Simulated physical boarding pass rendering */}
                {recentItem && (
                  <div className="w-full max-w-full sm:max-w-2xl px-2 mx-auto relative mb-6">
                    <BoardingPass item={recentItem} theme={theme} />
                  </div>
                )}

                {/* Pass actions panel */}
                <div className="w-full max-w-sm flex flex-col gap-2 mx-auto shrink-0">
                  <button
                    onClick={() => {
                      // Custom print logic window trigger (highly real UX)
                      window.print();
                    }}
                    type="button"
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 flex items-center justify-center gap-2 border cursor-pointer ${
                      isLight 
                        ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200 shadow-sm' 
                        : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                    }`}
                  >
                    <Printer className="w-4 h-4 text-indigo-400" /> Print Physical Boarding Pass
                  </button>

                  <button
                    onClick={handleFinish}
                    type="button"
                    className="w-full py-3 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-emerald-500/15 cursor-pointer"
                  >
                    Check-in Completed <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
