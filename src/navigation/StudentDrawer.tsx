// Student drawer (ARCHITECTURE §4, §7): CMS drawer keys → screens. Routes stay here in code; labels,
// groups, order and badges come from GET /cms/config and GET /badges. A key the CMS sends that is not
// listed here is hidden. Every key is a placeholder until its card lands (C13 home, C14 timetable…).
import type { ComponentType } from 'react';
import { createPlaceholderScreen, createRoleDrawer } from '@skl/shared/index';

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

const screens = Object.fromEntries(STUDENT_DRAWER_KEYS.map(key => [key, createPlaceholderScreen(key)])) as Record<
  StudentDrawerKey,
  ComponentType
>;

export const StudentDrawer = createRoleDrawer<StudentDrawerKey>({ screens, initialRouteName: 'home' });
