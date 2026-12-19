// Student drawer (ARCHITECTURE §4, §7): CMS drawer keys → screens. Routes stay here in code; labels,
// groups, order and badges come from GET /cms/config and GET /badges. A key the CMS sends that is not
// listed here is hidden. Keys without a screen yet are placeholders until their card lands.
// A key can carry detail screens in its stack: reportCards → #17 Report card (C17); the Material viewer
// (#28, C18) sits in every stack that opens files: materials, library, homework (hand-ins), news (C19 attachments).
import {
  AgendaScreen,
  AttendanceScreen,
  CalendarScreen,
  ConductScreen,
  ExamTimetableScreen,
  GradesScreen,
  HomeworkScreen,
  LibraryScreen,
  MaterialViewerScreen,
  MaterialsScreen,
  FeesScreen,
  HelpScreen,
  NotificationsScreen,
  MessagesScreen,
  ChatScreen,
  CHAT_ROUTE,
  REPORT_CARD_ROUTE,
  ReportCardScreen,
  ReportCardsScreen,
  PROFILE_ROUTE,
  SchoolNewsScreen,
  AnnouncementDetailScreen,
  LessonDetailScreen,
  LESSON_DETAIL_ROUTE,
  NEWS_DETAIL_ROUTE,
  SettingsScreen,
  StudentHomeScreen,
  StudentProfileScreen,
  TimetableScreen,
  createPlaceholderScreen,
  createRoleDrawer,
  viewerRouteFor,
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

/** Keys with a real screen: all of them since C21. A key added later starts as a placeholder. */
const BUILT: Partial<Record<StudentDrawerKey, RoleDrawerScreen>> = {
  home: StudentHomeScreen,
  agenda: AgendaScreen,
  examTimetable: ExamTimetableScreen,
  homework: { root: HomeworkScreen, details: { [viewerRouteFor('homework')]: MaterialViewerScreen } },
  materials: {
    root: MaterialsScreen,
    details: { [viewerRouteFor('materials')]: MaterialViewerScreen, [LESSON_DETAIL_ROUTE]: LessonDetailScreen },
  },
  library: { root: LibraryScreen, details: { [viewerRouteFor('library')]: MaterialViewerScreen } },
  grades: GradesScreen,
  reportCards: { root: ReportCardsScreen, details: { [REPORT_CARD_ROUTE]: ReportCardScreen } },
  attendance: AttendanceScreen,
  notifications: NotificationsScreen,
  messages: { root: MessagesScreen, details: { [CHAT_ROUTE]: ChatScreen } },
  timetable: TimetableScreen,
  calendar: CalendarScreen,
  conduct: ConductScreen,
  fees: FeesScreen,
  settings: { root: SettingsScreen, details: { [PROFILE_ROUTE]: StudentProfileScreen } },
  help: HelpScreen,
  news: {
    root: SchoolNewsScreen,
    details: { [viewerRouteFor('news')]: MaterialViewerScreen, [NEWS_DETAIL_ROUTE]: AnnouncementDetailScreen },
  },
};

const screens = Object.fromEntries(
  STUDENT_DRAWER_KEYS.map(key => [key, BUILT[key] ?? createPlaceholderScreen(key)]),
) as Record<StudentDrawerKey, RoleDrawerScreen>;

export const StudentDrawer = createRoleDrawer<StudentDrawerKey>({ screens, initialRouteName: 'home' });
