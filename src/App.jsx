import { Routes, Route, Link, useLocation } from "react-router-dom";
import TaskPage from "./TaskPage";
import ContactPage from "./ContactPage";
import { 
  ListChecks, 
  Home, 
  Mail, 
  Menu, 
  X,
  Bell,
  Settings
} from "lucide-react";
import { useState } from "react";

function App() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isContactPage = location.pathname === "/contact";

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-indigo-900 to-purple-900">
      {/* Animated background for entire app */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 backdrop-blur-lg bg-white/5 border-b border-white/10 top-0">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Brand */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500 rounded-lg blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative p-2 bg-linear-to-br from-purple-500 to-pink-500 rounded-lg">
                  <ListChecks className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-linear-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  TaskNova
                </h1>
                <p className="text-xs text-purple-200/40">Organize your day</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {/* Navigation Links */}
              <Link
                to="/"
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                  !isContactPage 
                    ? 'bg-white/10 text-white border border-white/20' 
                    : 'text-purple-200/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Home className="w-4 h-4" />
                Tasks
              </Link>
              
              <Link
                to="/contact"
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                  isContactPage 
                    ? 'bg-white/10 text-white border border-white/20' 
                    : 'text-purple-200/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Mail className="w-4 h-4" />
                Contact
              </Link>
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-3">
              {/* Notification Bell */}
              <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200/60 hover:text-white transition-all border border-white/10">
                <Bell className="w-5 h-5" />
              </button>

              {/* Settings */}
              <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200/60 hover:text-white transition-all border border-white/10">
                <Settings className="w-5 h-5" />
              </button>

              {/* Dynamic Navigation Button (Mobile & Desktop) */}
              <Link
                to={isContactPage ? "/" : "/contact"}
                className={`px-5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                  isContactPage 
                    ? 'bg-linear-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600' 
                    : 'bg-linear-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600'
                }`}
              >
                {isContactPage ? (
                  <>
                    <Home className="w-4 h-4" />
                    <span className="hidden sm:inline">Tasks</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    <span className="hidden sm:inline">Contact</span>
                  </>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200/60 hover:text-white transition-all border border-white/10"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/10">
              <nav className="flex flex-col gap-2">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${
                    !isContactPage 
                      ? 'bg-white/10 text-white border border-white/20' 
                      : 'text-purple-200/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Home className="w-5 h-5" />
                  <span>Tasks</span>
                  {!isContactPage && (
                    <span className="ml-auto text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                      Current
                    </span>
                  )}
                </Link>
                
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${
                    isContactPage 
                      ? 'bg-white/10 text-white border border-white/20' 
                      : 'text-purple-200/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Mail className="w-5 h-5" />
                  <span>Contact</span>
                  {isContactPage && (
                    <span className="ml-auto text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                      Current
                    </span>
                  )}
                </Link>

                <div className="h-px bg-white/10 my-2"></div>

                <button className="px-4 py-3 rounded-xl transition-all flex items-center gap-3 text-purple-200/60 hover:text-white hover:bg-white/5">
                  <Bell className="w-5 h-5" />
                  <span>Notifications</span>
                </button>

                <button className="px-4 py-3 rounded-xl transition-all flex items-center gap-3 text-purple-200/60 hover:text-white hover:bg-white/5">
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<TaskPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      {/* Global Styles */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default App;