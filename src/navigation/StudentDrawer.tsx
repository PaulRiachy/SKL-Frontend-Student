// Student drawer (ARCHITECTURE §4, §7): CMS drawer keys → screens. Routes stay here in code; labels,
// groups, order and badges come from GET /cms/config and GET /badges. A key the CMS sends that is not
// listed here is hidden. Keys without a screen yet are placeholders until their card lands (C17 grades…).
import type { ComponentType } from 'react';
import {
  AgendaScreen,
  AttendanceScreen,
  CalendarScreen,
  ExamTimetableScreen,
  HomeworkScreen,
  NotificationsScreen,
  StudentHomeScreen,
  TimetableScreen,
  createPlaceholderScreen,
  createRoleDrawer,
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

/** Keys with a real screen (C13–C16); every other key is a placeholder. */
const BUILT: Partial<Record<StudentDrawerKey, ComponentType>> = {
  home: StudentHomeScreen,
  agenda: AgendaScreen,
  examTimetable: ExamTimetableScreen,
  homework: HomeworkScreen,
  attendance: AttendanceScreen,
  notifications: NotificationsScreen,
  timetable: TimetableScreen,
  calendar: CalendarScreen,
};

const screens = Object.fromEntries(
  STUDENT_DRAWER_KEYS.map(key => [key, BUILT[key] ?? createPlaceholderScreen(key)]),
) as Record<StudentDrawerKey, ComponentType>;

export const StudentDrawer = createRoleDrawer<StudentDrawerKey>({ screens, initialRouteName: 'home' });
