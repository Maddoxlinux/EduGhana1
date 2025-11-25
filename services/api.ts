import { supabase } from '../lib/supabase';
import { School, User, UserRole, SchoolStatus, Class, Grade } from '../types';

/**
 * EDUGHANA API SERVICE (LIVE)
 */

const mapSchool = (data: any): School => ({
  id: data.id,
  name: data.name,
  slug: data.slug,
  region: data.region,
  district: data.district,
  contactEmail: data.contact_email,
  logoUrl: data.logo_url || 'https://placehold.co/100x100/png?text=School',
  status: data.status as SchoolStatus,
  themePrimary: data.theme_primary || '#000000',
  themeSecondary: data.theme_secondary || '#FFFFFF',
  studentCount: data.student_count || 0,
  smsCreditsBalance: data.sms_credits_balance || 0
});

const mapUser = (data: any): User => ({
  id: data.id,
  email: data.email,
  fullName: data.full_name,
  role: data.role as UserRole,
  schoolId: data.school_id,
  isActive: data.is_active,
  avatarUrl: data.avatar_url
});

export const api = {
  
  // 1. SCHOOLS
  async getSchools(query?: string): Promise<School[]> {
    let req = supabase.from('schools').select('*');
    
    if (query) {
      req = req.eq('status', 'ACTIVE')
               .or(`name.ilike.%${query}%,region.ilike.%${query}%`);
    } else {
      req = req.limit(20); // Default limit
    }
    
    const { data, error } = await req;
    if (error) throw error;
    return (data || []).map(mapSchool);
  },

  async getSchoolById(id: string): Promise<School | undefined> {
    const { data, error } = await supabase.from('schools').select('*').eq('id', id).single();
    if (error) return undefined;
    return mapSchool(data);
  },

  // 2. USERS
  async getCurrentUser(userId: string): Promise<User | null> {
    const { data, error } = await supabase.from('users').select('*').eq('id', userId).single();
    if (error) {
      console.warn("User fetch error:", error);
      return null;
    }
    return mapUser(data);
  },

  // 3. TEACHER SPECIFIC
  async getTeacherClasses(teacherId: string): Promise<Class[]> {
    // In a real app, we'd have a teacher_classes junction table. 
    // For this phase, we fetch all classes in the teacher's school (simplified).
    const { data: userData } = await supabase.from('users').select('school_id').eq('id', teacherId).single();
    if (!userData?.school_id) return [];

    const { data, error } = await supabase.from('classes')
      .select('*')
      .eq('school_id', userData.school_id);
      
    if (error) throw error;
    return data.map((d: any) => ({
        id: d.id,
        name: d.name,
        schoolId: d.school_id,
        gradeLevel: d.grade_level
    }));
  },

  async getGradebook(classId: string, subjectId: string): Promise<Grade[]> {
    const { data, error } = await supabase.from('grades')
      .select('*, users:student_id(full_name)')
      .eq('subject_id', subjectId);
      // In real app, filter by classId via student enrollment

    if (error) throw error;
    return data.map((d: any) => ({
        id: d.id,
        studentId: d.student_id,
        studentName: d.users?.full_name || 'Unknown Student',
        subjectId: d.subject_id,
        caScore: d.ca_score,
        examScore: d.exam_score,
        totalScore: d.total_score
    }));
  }
};