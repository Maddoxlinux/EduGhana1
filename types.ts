export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  SCHOOL_ADMIN = 'SCHOOL_ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
}

export enum SchoolStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export interface School {
  id: string; // UUID
  name: string;
  slug: string;
  region: string;
  district: string;
  contactEmail?: string; // Mapped from contact_email
  logoUrl?: string; // Mapped from logo_url
  status: SchoolStatus;
  themePrimary: string; // Mapped from theme_primary
  themeSecondary: string; // Mapped from theme_secondary
  studentCount: number; // Mapped from student_count
  smsCreditsBalance: number; // Mapped from sms_credits_balance
}

export interface User {
  id: string; // UUID
  email: string;
  fullName: string; // Mapped from full_name
  role: UserRole;
  schoolId?: string; // Mapped from school_id
  isActive: boolean; // Mapped from is_active
  avatarUrl?: string; // Mapped from avatar_url
}

export interface Class {
  id: string;
  name: string; // e.g., "SHS 2 Science A"
  schoolId: string;
  gradeLevel: string; // e.g., "SHS 2"
}

export interface Subject {
  id: string;
  name: string; // e.g., "Core Mathematics"
  code: string; // e.g., "CMATH101"
}

export interface Grade {
  id: string;
  studentId: string;
  studentName?: string; // Joined field
  subjectId: string;
  caScore: number;
  examScore: number;
  totalScore: number;
}