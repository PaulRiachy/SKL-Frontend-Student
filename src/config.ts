// App identity (ARCHITECTURE §4). Environment values (API mode, base URL) come from react-native-config (.env.*).
export const APP_ROLE = 'student' as const;
export type AppRole = typeof APP_ROLE;

export const APP_ID = 'lb.edu.alarz.skl.student';
