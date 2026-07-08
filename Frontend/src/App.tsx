import { useEffect, useState } from "react";
import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal } from "@azure/msal-react";
import { InteractionStatus, type AccountInfo } from "@azure/msal-browser";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  ClipboardList,
  Clock3,
  FileCheck2,
  LayoutDashboard,
  LogIn,
  LogOut,
  Mail,
  ShieldCheck,
  UsersRound
} from "lucide-react";
import { isMsalConfigured, loginRequest, msalConfig } from "./authConfig";
import facultyLoginImage from "../images/banner.jpg";

const getAccountName = (account: AccountInfo | undefined) =>
  account?.name || account?.username || "Faculty";

type FacultyCourse = {
  id: string;
  code: string;
  title: string;
  section: string;
  term: string;
  meetingTime: string;
  enrolled: number;
  pendingSubmissions: number;
  gradedSubmissions: number;
  nextDue: string;
};

const facultyCourses: FacultyCourse[] = [
  {
    id: "cosc-1336-01",
    code: "COSC 1336",
    title: "Programming Fundamentals",
    section: "Section 01",
    term: "Fall 2026",
    meetingTime: "Mon/Wed 10:00 AM",
    enrolled: 42,
    pendingSubmissions: 18,
    gradedSubmissions: 124,
    nextDue: "Lab 4 due Jul 12"
  },
  {
    id: "cosc-2436-02",
    code: "COSC 2436",
    title: "Data Structures",
    section: "Section 02",
    term: "Fall 2026",
    meetingTime: "Tue/Thu 1:00 PM",
    enrolled: 36,
    pendingSubmissions: 9,
    gradedSubmissions: 98,
    nextDue: "Project draft due Jul 15"
  },
  {
    id: "cosc-3360-01",
    code: "COSC 3360",
    title: "Operating Systems",
    section: "Section 01",
    term: "Fall 2026",
    meetingTime: "Tue/Thu 4:00 PM",
    enrolled: 31,
    pendingSubmissions: 14,
    gradedSubmissions: 87,
    nextDue: "Quiz 2 due Jul 18"
  }
];

const totalStudents = facultyCourses.reduce((total, course) => total + course.enrolled, 0);
const pendingReviews = facultyCourses.reduce(
  (total, course) => total + course.pendingSubmissions,
  0
);
const gradedSubmissions = facultyCourses.reduce(
  (total, course) => total + course.gradedSubmissions,
  0
);

type FacultySignInProps = {
  isBusy: boolean;
  onSignIn: () => void;
};

function FacultySignIn({ isBusy, onSignIn }: FacultySignInProps) {
  return (
    <section className="faculty-signin">
      <div className="signin-copy">
        <p className="eyebrow">University of Houston</p>
        <h1>Faculty AI Grader Portal</h1>
        <p className="lede">
          Faculty can access their courses, review student assignment submissions, and use AI to
          grade them.
        </p>

        <div className="signin-actions">
          <button
            className="btn btn-uh-primary app-action-button"
            type="button"
            onClick={onSignIn}
            disabled={!isMsalConfigured || isBusy}
          >
            <LogIn size={18} aria-hidden="true" />
            <span>Faculty sign in</span>
          </button>
        </div>
      </div>

      <aside className="signin-image-panel" aria-label="University of Houston campus">
        <img src={facultyLoginImage} alt="University of Houston campus banner" />
      </aside>
    </section>
  );
}

type FacultyCoursesPageProps = {
  account: AccountInfo | undefined;
  selectedCourseId: string;
  onSelectCourse: (courseId: string) => void;
};

function FacultyCoursesPage({ account, selectedCourseId, onSelectCourse }: FacultyCoursesPageProps) {
  const selectedCourse =
    facultyCourses.find((course) => course.id === selectedCourseId) ?? facultyCourses[0];

  return (
    <section className="courses-page">
      <div className="dashboard-hero">
        <div>
          <p className="eyebrow">Faculty Dashboard</p>
          <h1>Welcome, {getAccountName(account)}</h1>
          <p className="lede">
            Your assigned University of Houston courses are ready for review.
          </p>
        </div>
        <div className="faculty-contact">
          <Mail size={18} aria-hidden="true" />
          <span>{account?.username || "Faculty account"}</span>
        </div>
      </div>

      <div className="dashboard-stats" aria-label="Course summary">
        <article className="stat-card">
          <BookOpen size={22} aria-hidden="true" />
          <div>
            <span>Active courses</span>
            <strong>{facultyCourses.length}</strong>
          </div>
        </article>
        <article className="stat-card">
          <UsersRound size={22} aria-hidden="true" />
          <div>
            <span>Total students</span>
            <strong>{totalStudents}</strong>
          </div>
        </article>
        <article className="stat-card">
          <ClipboardList size={22} aria-hidden="true" />
          <div>
            <span>Pending reviews</span>
            <strong>{pendingReviews}</strong>
          </div>
        </article>
        <article className="stat-card">
          <FileCheck2 size={22} aria-hidden="true" />
          <div>
            <span>Graded submissions</span>
            <strong>{gradedSubmissions}</strong>
          </div>
        </article>
      </div>

      <div className="courses-toolbar">
        <div>
          <p className="section-label">Courses</p>
          <h2>Fall 2026</h2>
        </div>
        <span className="semester-badge">
          <LayoutDashboard size={16} aria-hidden="true" />
          {facultyCourses.length} assigned
        </span>
      </div>

      <article className="selected-course-panel">
        <div>
          <p className="section-label">Active Course</p>
          <h2>
            {selectedCourse.code}: {selectedCourse.title}
          </h2>
          <span>
            {selectedCourse.section} / {selectedCourse.meetingTime}
          </span>
        </div>
        <div className="selected-course-counts">
          <span>{selectedCourse.pendingSubmissions} pending</span>
          <span>{selectedCourse.gradedSubmissions} graded</span>
        </div>
      </article>

      <div className="course-grid">
        {facultyCourses.map((course) => (
          <article
            className={course.id === selectedCourse.id ? "course-card is-selected" : "course-card"}
            key={course.id}
          >
            <div className="course-card-header">
              <div>
                <p>{course.code}</p>
                <h3>{course.title}</h3>
                <span>{course.section}</span>
              </div>
              <span className="term-pill">{course.term}</span>
            </div>

            <dl className="course-details">
              <div>
                <dt>
                  <CalendarClock size={16} aria-hidden="true" />
                  Meets
                </dt>
                <dd>{course.meetingTime}</dd>
              </div>
              <div>
                <dt>
                  <UsersRound size={16} aria-hidden="true" />
                  Enrolled
                </dt>
                <dd>{course.enrolled} students</dd>
              </div>
              <div>
                <dt>
                  <Clock3 size={16} aria-hidden="true" />
                  Next due
                </dt>
                <dd>{course.nextDue}</dd>
              </div>
            </dl>

            <div className="course-progress">
              <div>
                <span>Pending</span>
                <strong>{course.pendingSubmissions}</strong>
              </div>
              <div>
                <span>Graded</span>
                <strong>{course.gradedSubmissions}</strong>
              </div>
            </div>

            <button
              className="btn btn-uh-outline app-action-button course-button"
              type="button"
              onClick={() => onSelectCourse(course.id)}
            >
              <span>{course.id === selectedCourse.id ? "Current course" : "Open course"}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const { instance, accounts, inProgress } = useMsal();
  const [selectedCourseId, setSelectedCourseId] = useState(facultyCourses[0]?.id ?? "");
  const isBusy = inProgress !== InteractionStatus.None;
  const activeAccount = instance.getActiveAccount() ?? accounts[0];

  useEffect(() => {
    if (!instance.getActiveAccount() && accounts.length > 0) {
      instance.setActiveAccount(accounts[0]);
    }
  }, [accounts, instance]);

  useEffect(() => {
    if (activeAccount && window.location.pathname !== "/courses") {
      window.history.replaceState(null, "", "/courses");
    }
  }, [activeAccount]);

  const signIn = () => {
    if (!isMsalConfigured || isBusy) {
      return;
    }

    void instance.loginRedirect(loginRequest).catch((error) => {
      console.error("Login failed", error);
    });
  };

  const signOut = () => {
    void instance
      .logoutRedirect({
        account: activeAccount,
        postLogoutRedirectUri: msalConfig.auth.postLogoutRedirectUri
      })
      .catch((error) => {
        console.error("Logout failed", error);
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="app-shell">
      <header className="site-header bg-white border-bottom">
        <nav className="navbar navbar-expand-lg">
          <div className="container-xl">
            <a className="navbar-brand brand" href="/" aria-label="AI Grader home">
              <span className="brand-mark" aria-hidden="true">
                <ShieldCheck size={22} />
              </span>
              <span>
                <strong>AI Grader</strong>
                <small>University of Houston</small>
              </span>
            </a>

            <div className="d-flex align-items-center gap-2 ms-lg-auto">
              <AuthenticatedTemplate>
                {activeAccount ? (
                  <span className="d-none d-md-inline text-secondary small text-truncate account-chip">
                    {activeAccount.username}
                  </span>
                ) : null}
                <button
                  className="btn btn-uh-outline app-action-button"
                  type="button"
                  onClick={signOut}
                  disabled={isBusy}
                >
                  <LogOut size={18} aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </AuthenticatedTemplate>

            
            </div>
          </div>
        </nav>
      </header>

      <main className="workspace container-xl">
        <AuthenticatedTemplate>
          <FacultyCoursesPage
            account={activeAccount}
            selectedCourseId={selectedCourseId}
            onSelectCourse={setSelectedCourseId}
          />
        </AuthenticatedTemplate>

        <UnauthenticatedTemplate>
          <FacultySignIn isBusy={isBusy} onSignIn={signIn} />
        </UnauthenticatedTemplate>
      </main>

      <footer className="site-footer bg-white border-top">
        <div className="container-xl py-3 d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2">
          <span className="text-secondary small">
            &copy; {currentYear} University of Houston AI Grader
          </span>
         
        </div>
      </footer>
    </div>
  );
}
