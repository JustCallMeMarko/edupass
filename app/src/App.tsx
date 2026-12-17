import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ADMIN_ROUTES, PROFESSOR_ROUTES, ROUTES, STUDENT_ROUTES } from "./constants/routes";
import { ROLES } from "./constants/roles";
import Home from "./pages/Home";
import Legal from "./pages/Legal";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import BaseLayout from "./layouts/BaseLayout";
import StudentHome from "./pages/student/StudentHome";
import ProfessorHome from "./pages/professor/ProfessorHome";
import AdminHome from "./pages/admin/AdminHome";

import StudentClass from "./pages/student/StudentClass";
import StudentQuiz from "./pages/student/StudentQuiz";
import ProfessorClass from "./pages/professor/ProfessorClass";
import ProfessorQuiz from "./pages/professor/ProfessorQuiz";
import AdminRooms from "./pages/admin/AdminRooms";
import AdminHardware from "./pages/admin/AdminHardware";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminAuditLogs from "./pages/admin/AdminAuditLogs";
import AdminHoneypot from "./pages/admin/AdminHoneypot";
import AdminReports from "./pages/admin/AdminReports";
import Profile from "./pages/shared/Profile";
import Settings from "./pages/shared/Settings";
import HelpDocs from "./pages/shared/HelpDocs";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.SIGNUP} element={<SignUp />} />
        <Route path={ROUTES.PRIVACY} element={<Legal page="privacy" />} />
        <Route path={ROUTES.TERMS} element={<Legal page="terms" />} />

        <Route
          path={STUDENT_ROUTES.HOME}
          element={<BaseLayout role={ROLES.STUDENT} routes={STUDENT_ROUTES} />}
        >
          <Route index element={<StudentHome />} />
          <Route path={STUDENT_ROUTES.CLASS} element={<StudentClass />} />
          <Route path={STUDENT_ROUTES.QUIZ} element={<StudentQuiz />} />
          <Route path={STUDENT_ROUTES.PROFILE} element={<Profile />} />
          <Route path={STUDENT_ROUTES.SETTINGS} element={<Settings />} />
          <Route path={STUDENT_ROUTES.HELP} element={<HelpDocs />} />
        </Route>

        <Route
          path={PROFESSOR_ROUTES.HOME}
          element={<BaseLayout role={ROLES.PROFESSOR} routes={PROFESSOR_ROUTES} />}
        >
          <Route index element={<ProfessorHome />} />
          <Route path={PROFESSOR_ROUTES.CLASS} element={<ProfessorClass />} />
          <Route path={PROFESSOR_ROUTES.QUIZ} element={<ProfessorQuiz />} />
          <Route path={PROFESSOR_ROUTES.PROFILE} element={<Profile />} />
          <Route path={PROFESSOR_ROUTES.SETTINGS} element={<Settings />} />
          <Route path={PROFESSOR_ROUTES.HELP} element={<HelpDocs />} />
        </Route>

        <Route
          path={ADMIN_ROUTES.HOME}
          element={<BaseLayout role={ROLES.ADMIN} routes={ADMIN_ROUTES} />}
        >
          <Route index element={<AdminHome />} />
          <Route path={ADMIN_ROUTES.ROOMS} element={<AdminRooms />} />
          <Route path={ADMIN_ROUTES.HARDWARE} element={<AdminHardware />} />
          <Route path={ADMIN_ROUTES.USERS} element={<AdminUsers />} />
          <Route path={ADMIN_ROUTES.AUDIT_LOGS} element={<AdminAuditLogs />} />
          <Route path={ADMIN_ROUTES.HONEYPOT} element={<AdminHoneypot />} />
          <Route path={ADMIN_ROUTES.REPORTS} element={<AdminReports />} />
          <Route path={ADMIN_ROUTES.PROFILE} element={<Profile />} />
          <Route path={ADMIN_ROUTES.SETTINGS} element={<Settings />} />
          <Route path={ADMIN_ROUTES.HELP} element={<HelpDocs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
