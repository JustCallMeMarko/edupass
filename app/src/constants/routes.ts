import { ROLES } from "./roles";

export const ROUTES = {
  HOME: "/",
  TERMS: "/terms",
  PRIVACY: "/privacy",
  LOGIN: "/login",
  SIGNUP: "/signup",

  STUDENT: `/${ROLES.STUDENT}`,
  PROFESSOR: `/${ROLES.PROFESSOR}`,
  ADMIN: `/${ROLES.ADMIN}`,
};

export const STUDENT_ROUTES = {
  HOME: ROUTES.STUDENT,
  CLASS: ROUTES.STUDENT + "/class",
  QUIZ: ROUTES.STUDENT + "/quiz",
  PROFILE: ROUTES.STUDENT + "/profile",
  SETTINGS: ROUTES.STUDENT + "/settings",
  HELP: ROUTES.STUDENT + "/help",
} as const;

export const PROFESSOR_ROUTES = {
  HOME: ROUTES.PROFESSOR,
  CLASS: ROUTES.PROFESSOR + "/class",
  QUIZ: ROUTES.PROFESSOR + "/quiz",
  PROFILE: ROUTES.PROFESSOR + "/profile",
  SETTINGS: ROUTES.PROFESSOR + "/settings",
  HELP: ROUTES.PROFESSOR + "/help",
} as const;

export const ADMIN_ROUTES = {
  HOME: ROUTES.ADMIN,
  ROOMS: ROUTES.ADMIN + "/rooms",
  HARDWARE: ROUTES.ADMIN + "/hardware",
  USERS: ROUTES.ADMIN + "/users",
  AUDIT_LOGS: ROUTES.ADMIN + "/audit-logs",
  HONEYPOT: ROUTES.ADMIN + "/honeypot",
  REPORTS: ROUTES.ADMIN + "/reports",
  PROFILE: ROUTES.ADMIN + "/profile",
  SETTINGS: ROUTES.ADMIN + "/settings",
  HELP: ROUTES.ADMIN + "/help",
} as const;

export type DashboardRoutes = Pick<typeof STUDENT_ROUTES, "HOME" | "PROFILE" | "SETTINGS" | "HELP">;
