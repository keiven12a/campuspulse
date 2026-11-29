
import { Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Sidebar from './components/layout/Sidebar.jsx'
import HeroSection from './components/landing/HeroSection.jsx'
import IntroductionSection from './components/landing/IntroductionSection.jsx'
import HowItWorks from './components/landing/HowItWorks.jsx'
import BenefitsSection from './components/landing/BenefitsSection.jsx'
import CTASection from './components/landing/CTASection.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register'
import StudentDashboard from './pages/student/Dashboard.jsx'
import ReportIssue from './pages/student/ReportIssue.jsx'
import MyReports from './pages/student/MyReports.jsx'
import ReportDetails from './pages/student/ReportDetails.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import ManageReports from './pages/admin/ManageReports.jsx'
import AdminReportDetails from './pages/admin/AdminReportDetails.jsx'
import Notifications from './pages/student/Notifications.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <IntroductionSection />
      <HowItWorks />
      <BenefitsSection />
      <CTASection />
      <Footer />
    </main>
  )
}

function PlaceholderPage({ title }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-8 text-center shadow-md sm:p-10">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl font-bold text-primary">
          C
        </div>

        <h1 className="text-3xl font-bold text-text-primary">
          {title}
        </h1>

        <p className="mt-4 leading-7 text-text-secondary">
          This page will be developed in a future milestone.
          Thank you for being part of CampusPulse.
        </p>

        <Link
          to="/"
          className="mt-7 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}

// Reusable dashboard layout
function DashboardPage({ role, children }) {
  const isAdmin = role === 'admin'

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row">
        <Sidebar role={role} />

        <main className="min-w-0 flex-1 p-6 sm:p-8">
          {!children && (
            <div className="mb-8">
              <p className="text-sm font-medium text-primary">
                {isAdmin ? 'Administration' : 'Student Portal'}
              </p>

              <h1 className="mt-2 text-3xl font-bold text-text-primary">
                {isAdmin ? 'Admin Dashboard' : 'Student Dashboard'}
              </h1>

              <p className="mt-2 text-text-secondary">
                {isAdmin
                  ? 'Manage campus reports and help improve the campus community.'
                  : 'Welcome! Report campus issues and follow their progress.'}
              </p>
            </div>
          )}

          {children || (
            <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-text-primary">
                Manage Campus Issues
              </h2>

              <p className="mt-2 text-sm leading-6 text-text-secondary">
                Your report management tools will appear here as we build the admin dashboard.
              </p>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  )
}

function NotFoundPage() {
  return <PlaceholderPage title="404 - Page Not Found" />
}


function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student-only routes */}
      <Route element={<ProtectedRoute allowedRole="student" />}>
        <Route
          path="/student/dashboard"
          element={
            <DashboardPage role="student">
              <StudentDashboard />
            </DashboardPage>
          }
        />
        <Route
          path="/student/report"
          element={
            <DashboardPage role="student">
              <ReportIssue />
            </DashboardPage>
          }
        />
        <Route
          path="/student/reports"
          element={
            <DashboardPage role="student">
              <MyReports />
            </DashboardPage>
          }
        />
        <Route
          path="/student/reports/:id"
          element={
            <DashboardPage role="student">
              <ReportDetails />
            </DashboardPage>
          }
        />
        <Route
          path="/student/notifications"
          element={
            <DashboardPage role="student">
              <Notifications />
            </DashboardPage>
          }
        />
      </Route>

      {/* Admin-only routes */}
      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route
          path="/admin/dashboard"
          element={
            <DashboardPage role="admin">
              <AdminDashboard />
            </DashboardPage>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <DashboardPage role="admin">
              <ManageReports />
            </DashboardPage>
          }
        />
        <Route
          path="/admin/reports/:id"
          element={
            <DashboardPage role="admin">
              <AdminReportDetails />
            </DashboardPage>
          }
        />
        <Route
          path="/admin/notifications"
          element={
            <DashboardPage role="admin">
              <Notifications />
            </DashboardPage>
          }
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App

