export interface School {
  id: string;
  name: string;
  status: 'Healthy' | 'Warning' | 'Critical';
  academicPerformance: number;
  studentTeacherRatio: number;
  infrastructureScore: number;
  facultyCount: number;
  description: string;
}

export const mockSchools: School[] = [
  {
    id: 'school-1',
    name: 'Greenwood High',
    status: 'Healthy',
    academicPerformance: 85,
    studentTeacherRatio: 15,
    infrastructureScore: 90,
    facultyCount: 50,
    description: 'Top-rated public school known for its excellent science and arts programs.',
  },
  {
    id: 'school-2',
    name: 'Northwood Academy',
    status: 'Warning',
    academicPerformance: 72,
    studentTeacherRatio: 25,
    infrastructureScore: 60,
    facultyCount: 35,
    description: 'Private academy with a focus on sports, but academic performance needs improvement.',
  },
  {
    id: 'school-3',
    name: 'Oakridge International',
    status: 'Healthy',
    academicPerformance: 92,
    studentTeacherRatio: 12,
    infrastructureScore: 85,
    facultyCount: 60,
    description: 'International school offering a world-class curriculum and diverse student body.',
  },
  {
    id: 'school-4',
    name: 'Riverdale Public School',
    status: 'Critical',
    academicPerformance: 60,
    studentTeacherRatio: 30,
    infrastructureScore: 50,
    facultyCount: 25,
    description: 'Public school facing challenges with overcrowding and outdated facilities. Needs immediate attention.',
  },
];
