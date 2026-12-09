// Student drawer (ARCHITECTURE §4, §7): CMS drawer keys → screens. Routes stay here in code; labels,
// groups, order and badges come from GET /cms/config and GET /badges. A key the CMS sends that is not
// listed here is hidden. Keys without a screen yet are placeholders until their card lands (C18 materials…).
// A key can carry detail screens in its stack: reportCards → #17 Report card (C17).
import {
  AgendaScreen,
  AttendanceScreen,
  CalendarScreen,
  ExamTimetableScreen,
  GradesScreen,
  HomeworkScreen,
  NotificationsScreen,
  REPORT_CARD_ROUTE,
  ReportCardScreen,
  ReportCardsScreen,
  StudentHomeScreen,
  TimetableScreen,
  createPlaceholderScreen,
  createRoleDrawer,
  type RoleDrawerScreen,
} from '@skl/shared/index';

export const STUDENT_DRAWER_KEYS = [
  'home',
  'agenda',
  'materials',
  'timetable',
  'homework',
  'examTimetable',
  'grades',
  'reportCards',
  'conduct',
  'attendance',
  'messages',
  'notifications',
  'news',
  'library',
  'calendar',
  'fees',
  'settings',
  'help',
] as const;

export type StudentDrawerKey = (typeof STUDENT_DRAWER_KEYS)[number];

/** Keys with a real screen (C13–C17); every other key is a placeholder. */
const BUILT: Partial<Record<StudentDrawerKey, RoleDrawerScreen>> = {
  home: StudentHomeScreen,
  agenda: AgendaScreen,
  examTimetable: ExamTimetableScreen,
  homework: HomeworkScreen,
  grades: GradesScreen,
  reportCards: { root: ReportCardsScreen, details: { [REPORT_CARD_ROUTE]: ReportCardScreen } },
  attendance: AttendanceScreen,
  notifications: NotificationsScreen,
  timetable: TimetableScreen,
  calendar: CalendarScreen,
};

const screens = Object.fromEntries(
  STUDENT_DRAWER_KEYS.map(key => [key, BUILT[key] ?? createPlaceholderScreen(key)]),
) as Record<StudentDrawerKey, RoleDrawerScreen>;

export const StudentDrawer = createRoleDrawer<StudentDrawerKey>({ screens, initialRouteName: 'home' });
