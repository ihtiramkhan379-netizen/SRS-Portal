export type SubmissionType = 'registration' | 'abstract' | 'poster' | 'video';

export interface RegistrationData {
  fullName: string;
  email: string;
  institution: string;
  status: 'Student' | 'Faculty';
  academicYear?: string; // "1st Year", "2nd Year", "3rd Year", "4th Year", "Final Year (Fifth Year)"
  facultyRole?: string; // "Demonstrator", "Assistant Professor", "Associate Professor", "Professor", "Head of Department"
  phoneNumber: string;
  receiptFilename?: string; // registration receipt file
}

export interface AbstractData {
  title: string;
  authors: string;
  presentingAuthor: string;
  department: string;
  abstractText: string;
  pptFilename?: string; // PowerPoint file (.ppt/.pptx)
}

export interface PosterData {
  title: string;
  presentingAuthor: string;
  posterCategory: string; // Basic Science, Case Report, Clinical Research
  filename: string;
}

export interface VideoData {
  title: string;
  presenter: string;
  duration: string;
  videoLink?: string;
  filename?: string;
}

export interface SubmissionItem {
  id: string;
  type: SubmissionType;
  submittedAt: string;
  details: RegistrationData | AbstractData | PosterData | VideoData;
}
