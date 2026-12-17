import {
  Presentation,
  Bug,
  ClipboardList,
  FileChartColumn,
  Armchair,
  LayoutDashboard,
  ClipboardCheck,
  Cpu,
  Users,
} from "lucide-react";
import { ROLES } from "./roles";
import { ADMIN_ROUTES, PROFESSOR_ROUTES, STUDENT_ROUTES } from "./routes";

export const dashboardNavigation = {
  [ROLES.STUDENT]: {
    label: "Student",
    items: [
      { path: STUDENT_ROUTES.HOME, label: "Dashboard", icon: LayoutDashboard },
      { path: STUDENT_ROUTES.CLASS, label: "Class", icon: Presentation },
      { path: STUDENT_ROUTES.QUIZ, label: "Quiz", icon: ClipboardCheck },
    ],
  },
  [ROLES.PROFESSOR]: {
    label: "Professor",
    items: [
      { path: PROFESSOR_ROUTES.HOME, label: "Dashboard", icon: LayoutDashboard },
      { path: PROFESSOR_ROUTES.CLASS, label: "Class", icon: Presentation },
      { path: PROFESSOR_ROUTES.QUIZ, label: "Quiz", icon: ClipboardCheck },
    ],
  },
  [ROLES.ADMIN]: {
    label: "Admin",
    items: [
      { path: ADMIN_ROUTES.HOME, label: "Dashboard", icon: LayoutDashboard },
      { path: ADMIN_ROUTES.USERS, label: "Users", icon: Users },
      { path: ADMIN_ROUTES.ROOMS, label: "Rooms", icon: Armchair },
      { path: ADMIN_ROUTES.HARDWARE, label: "Hardware", icon: Cpu },
      { path: ADMIN_ROUTES.REPORTS, label: "Reports", icon: FileChartColumn },
      { path: ADMIN_ROUTES.AUDIT_LOGS, label: "Audit logs", icon: ClipboardList },
      { path: ADMIN_ROUTES.HONEYPOT, label: "Honeypot", icon: Bug },
    ],
  },
};

export type DashboardRole = keyof typeof dashboardNavigation;
