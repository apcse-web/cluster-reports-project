export interface School {
  id: string;
  name: string;
  status: 'Healthy' | 'Warning' | 'Critical';
  academicPerformance: number;
  studentTeacherRatio: number;
  infrastructureScore: number;
  facultyCount: number;
  description: string;
  visitingOfficer: {
    name: string;
    designation: string;
    mobileNo: string;
    employeeId: string;
    visitTime: string;
  };
  teacherStats: {
    sanctioned: number;
    working: number;
    present: number;
    inTime: number;
    late: number;
    onLeave: number;
    leaveApproved: string;
    onDuty: number;
    absent: number;
    lateMoreThan3Days: number;
    leftEarly: number;
    leavePercentage: number;
  };
  teachers: {
    name: string;
    id: string;
    practicingLessonPlan: boolean;
    hasTab: boolean;
  }[];
  studentStats: {
    total: number;
    byClass: {
      name: string;
      count: number;
    }[];
    attendancePercentage: number;
    mdmOptedPercentage: number;
    distributedItems: {
      egg: number;
      chikki: number;
      ragiJawa: number;
    };
    lowAttendance: number;
    ineligibleForBenefit: number;
    absentFor30Days: number;
    kitSuppliedPercentage: number;
    kitNotDistributedReason: string;
    noKitPercentage: number;
  };
  academics: {
    awareOfCalendar: boolean;
    syllabusCovered: boolean;
    workbooksCorrected: boolean;
    tarlTrained: string;
    assessmentsOnSchedule: boolean;
    scriptsEvaluated: boolean;
    marksPostedPercentage: number;
    remedialPlanned: boolean;
  };
  tabs: {
    missedTeacherIds: string;
    studentsWithoutTabs: number;
    awareOfEContent: boolean;
    allTrained: boolean;
  };
  schoolAdministration: {
    staffMeetings: boolean;
    academicDiscussionInMinutes: boolean;
    parentMeetings: string;
    timetablesPrepared: boolean;
    hmAwareOfLogin: boolean;
    hmAwareOfLeaveApproval: boolean;
    classWithoutTeacher: boolean;
    hmAwareOfSmf: boolean;
    hmAwareOfRhythmsApp: boolean;
    toiletsMaintained: boolean;
  };
  infrastructure: {
    criticalIndicators: number;
    girlsToilets: number;
    electricityMeters: number;
    drinkingWaterSystems: number;
    classrooms: number;
    buildings: number;
  };
  overallObservation: {
    rating: string;
    teacherPerformance: number;
    studentPerformance: number;
    schoolAdministration: number;
    infrastructure: number;
    visitNote: string;
  };
}

export const schoolDetails: Omit<School, 'id' | 'name' | 'status' | 'academicPerformance' | 'studentTeacherRatio' | 'infrastructureScore' | 'facultyCount' | 'description'> = {
  visitingOfficer: {
    name: 'CHILUKURI GOPI',
    designation: 'Mandal Education Officer',
    mobileNo: '9908080789',
    employeeId: '123456',
    visitTime: 'Jul 6 2024 11:27AM',
  },
  teacherStats: {
    sanctioned: 5,
    working: 5,
    present: 5,
    inTime: 5,
    late: 0,
    onLeave: 0,
    leaveApproved: 'N/A',
    onDuty: 5,
    absent: 0,
    lateMoreThan3Days: 0,
    leftEarly: 0,
    leavePercentage: 8.6,
  },
  teachers: [
    { name: 'TEKKEM RATNAKUMARI', id: '00011836', practicingLessonPlan: true, hasTab: false },
    { name: 'Eamani Siva parvati', id: '0739113', practicingLessonPlan: true, hasTab: false },
    { name: 'Subbarao Thella', id: '0739211', practicingLessonPlan: true, hasTab: false },
    { name: 'GUNJI CHINA KOTESWARA RAO', id: '1002255716', practicingLessonPlan: true, hasTab: false },
    { name: 'Devathoti Surekha', id: '1002256221', practicingLessonPlan: true, hasTab: false },
  ],
  studentStats: {
    total: 16,
    byClass: [
      { name: 'I - A', count: 6 },
      { name: 'II - A', count: 10 },
    ],
    attendancePercentage: 50,
    mdmOptedPercentage: 50,
    distributedItems: { egg: 0, chikki: 0, ragiJawa: 8 },
    lowAttendance: 0,
    ineligibleForBenefit: 0,
    absentFor30Days: 16,
    kitSuppliedPercentage: 0,
    kitNotDistributedReason: 'Kits are supplied but not distributed',
    noKitPercentage: 100,
  },
  academics: {
    awareOfCalendar: true,
    syllabusCovered: true,
    workbooksCorrected: true,
    tarlTrained: 'Yes, Practicing in class room',
    assessmentsOnSchedule: true,
    scriptsEvaluated: true,
    marksPostedPercentage: 0,
    remedialPlanned: true,
  },
  tabs: {
    missedTeacherIds: 'NA',
    studentsWithoutTabs: 0,
    awareOfEContent: false,
    allTrained: false,
  },
  schoolAdministration: {
    staffMeetings: true,
    academicDiscussionInMinutes: true,
    parentMeetings: 'Yes, Minutes Recorded',
    timetablesPrepared: true,
    hmAwareOfLogin: true,
    hmAwareOfLeaveApproval: true,
    classWithoutTeacher: false,
    hmAwareOfSmf: true,
    hmAwareOfRhythmsApp: true,
    toiletsMaintained: true,
  },
  infrastructure: {
    criticalIndicators: 4,
    girlsToilets: 1,
    electricityMeters: 1,
    drinkingWaterSystems: 0,
    classrooms: 4,
    buildings: 2,
  },
  overallObservation: {
    rating: 'Satisfied',
    teacherPerformance: 4.0,
    studentPerformance: 4.0,
    schoolAdministration: 4.0,
    infrastructure: 4.0,
    visitNote: 'Satisfied',
  },
};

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
    ...schoolDetails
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
    ...schoolDetails,
    teacherStats: {...schoolDetails.teacherStats, present: 30, onLeave: 5},
    studentStats: {...schoolDetails.studentStats, attendancePercentage: 65}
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
    ...schoolDetails,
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
    ...schoolDetails,
    studentStats: {...schoolDetails.studentStats, absentFor30Days: 25, attendancePercentage: 40},
    infrastructure: {...schoolDetails.infrastructure, criticalIndicators: 8}
  },
];
