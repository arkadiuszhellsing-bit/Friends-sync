/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth, AuthProvider } from './components/AuthContext';
import { LogIn, Plus, Users, Image as ImageIcon, MapPin, Star, LogOut, ChevronRight, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Components
import Home from './pages/Home';
import MeetingCreate from './pages/MeetingCreate';
import MeetingDetails from './pages/MeetingDetails';
import Gallery from './pages/Gallery';
import Venues from './pages/Venues';

function Navbar() {
  const { profile, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Meetings', path: '/', icon: Users },
    { name: 'Gallery', path: '/gallery', icon: ImageIcon },
    { name: 'Venues', path: '/venues', icon: MapPin },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-stone-200 z-50 px-6 py-3 safe-area-bottom md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 mr-8">
          <div className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center text-white font-bold italic">F</div>
          <span className="font-serif italic font-semibold text-lg">FriendSync</span>
        </div>

        <div className="flex items-center gap-8 md:gap-12 flex-1 justify-around md:justify-start">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 transition-all duration-300",
                  isActive ? "text-stone-900" : "text-stone-400 hover:text-stone-600"
                )}
              >
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className={cn(
                  "text-[10px] md:text-sm font-medium uppercase tracking-wider",
                  isActive ? "opacity-100" : "opacity-70"
                )}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/new" className="bg-stone-900 text-white p-2 rounded-full hover:scale-105 transition-transform">
            <Plus size={20} />
          </Link>
          {profile && (
            <button onClick={logout} className="text-stone-400 hover:text-stone-900 transition-colors">
              <LogOut size={20} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-stone-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="font-serif italic text-stone-500">Connecting friends...</p>
      </div>
    </div>
  );
}

function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { user, loading, signIn } = useAuth();

  if (loading) return <LoadingScreen />;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f0] px-6">
        <div className="max-w-md w-full bg-white rounded-[32px] p-8 shadow-xl shadow-stone-200/50 text-center">
          <div className="w-16 h-16 bg-stone-900 rounded-2xl flex items-center justify-center text-white text-3xl font-bold italic mx-auto mb-6 transform -rotate-6">
            F
          </div>
          <h1 className="text-4xl font-serif italic mb-4">FriendSync</h1>
          <p className="text-stone-500 mb-8 leading-relaxed">
            Preserve memories of outings with friends. Rate the places you visit and build your personal gallery of moments.
          </p>
          <button
            onClick={signIn}
            className="w-full flex items-center justify-center gap-3 bg-stone-900 text-white py-4 rounded-2xl font-medium hover:bg-stone-800 transition-all active:scale-95"
          >
            <LogIn size={20} />
            Continue with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0] pb-24 md:pb-0 md:pt-16">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthWrapper><Home /></AuthWrapper>} />
          <Route path="/new" element={<AuthWrapper><MeetingCreate /></AuthWrapper>} />
          <Route path="/meeting/:id" element={<AuthWrapper><MeetingDetails /></AuthWrapper>} />
          <Route path="/gallery" element={<AuthWrapper><Gallery /></AuthWrapper>} />
          <Route path="/venues" element={<AuthWrapper><Venues /></AuthWrapper>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
