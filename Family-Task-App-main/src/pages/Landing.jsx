import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircleIcon, 
  CalendarDaysIcon, 
  BellAlertIcon, 
  CurrencyDollarIcon, 
  Squares2X2Icon, 
  UserGroupIcon, 
  ArrowRightIcon, 
  StarIcon 
} from '@heroicons/react/24/solid';
import { 
  ChevronLeftIcon, 
  ChevronRightIcon 
} from '@heroicons/react/24/outline';

// Import any assets
const logo = '/src/assets/logo.svg';
export default function Landing() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-sky-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-fuchsia-300/40 dark:bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute top-48 -right-24 h-96 w-96 rounded-full bg-sky-300/40 dark:bg-sky-500/20 blur-3xl" />
      </div>
      <div className="relative container mx-auto px-4 py-16">
        {/* Header */}
        <header className="sticky top-0 z-40 -mx-4 px-4 py-3 mb-12 bg-transparent border-0 backdrop-blur-0 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="logo" className="w-10 h-10" onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNMTEuNjQgyMShLjM2YTEgMSAwIDAgMS0uOTctLjc2IDguMTkgOC4xOSAwIDAgMSAwLTQuNDggMSAxIDAgMCAxIDEuOTQuMzZjLjE0LjUxLjIxIDEuMDQuMjEgMS41NWE2LjA2IDYuMDYgMCAwIDEtLjIxIDEuNTYgMSAxIDAgMCAxLS45Ny43NnptLTYuNzctMThhMSAxIDAgMCAxIC4xNi0yIDkuOTMgOS45MyAwIDAgMCAtMi4yNC4yNiAxIDEgMCAwIDEtLjkyLS42IDEgMSAwIDAgMSAuNTUtMS4zIDExLjg0IDExLjg0IDAgMCAxIDIuODgtLjMyIDEgMSAwIDAgMSAxIC45N3ptMTYuNSAwYTEgMSAwIDAgMS0xLS45NyAxMS44NCAxMS44NCAwIDAgMSAyLjg4LjMyIDEgMSAwIDAgMS0uMzcgMS45NSAxIDEgMCAwIDEtLjkyLS4wNiA5LjkzIDkuOTMgMCAwIDAtMi4yNC0uMjYgMS4wNSAxLjA1IDAgMCAxLS4zNS0wLjAzek0yMiAxM2ExIDEgMCAwIDEtLjY0LS45MyA5IDkgMCAwIDAtMS00LjE5IDEgMSAwIDAgMSAuMzctMS4yOCAxIDEgMCAwIDEgMS4zNy4yN0ExMSA5Ljg5IDAgMCAxIDI0IDEyYTEgMSAwIDAgMS0uNjQuOTMgMSAxIDAgMCAxLTEuMTYtLjM3QTEgMSAwIDAgMSAyMiAxM3ptLTguNzctMi4yNGExIDEgMCAwIDAtMS4yLTEuNTkgNyA3IDAgMCAwLTMgMy4wNiAxIDEgMCAwIDAgMS44OS42NyA1IDUgMCAwIDEgMi4zMS0yLjE0ek0xMy42NyA0YTEgMSAwIDAgMC0xLjkgMGMwIC4yIDAtLjIgMCAwYTEwLjE1IDEwLjE1IDAgMCAxIDIuMTMgMyA3Ljg5IDcuODkgMCAwIDEgLjY1IDIuNjcgMSAxIDAgMSAwIDIgMCA5LjY1IDkuNjUgMCAwIDAtLjgxLTMuNzUgMTIuMTQgMTIuMTQgMCAwIDAtLTIuMDctMy4yN3pNOCLjA4IDkuMTRhMSAxIDAgMCAwLS4zNyAxLjQgNSA1IDAgMCAxIDIuMzEgMi4xNCAxIDEgMCAwIDAgMS4yLTEuNTkgNyA3IDAgMCAwLTMuMTQtMS45NUEuOTQuOTQgMCAwIDAgOC4wOCA5LjE0ek0xMiAxM2ExIDEgMCAwIDAtMSAxdjFhMSAxIDAgMCAwIDIgMHYtMWExIDEgMCAwIDAtMS0xem0tOS43NS0uNjVhMSAxIDAgMCAwLTEuMTYuMzcgMSAxIDAgMCAwIC4yNCAxLjM5IDkuODggOS44OCAwIDAgMSAyLjEzIDIuNzEgMSAxIDAgMSAwIDEuODktLjY3IDcuODkgNy44OSAwIDAgMC0xLjctMi4yIDEgMSAwIDAgMS0xLjQtLjE5eiIgY2xhc3M9ImNvbG9yQ3VycmVudENvbG9yIj48L3BhdGg+PC9zdmc+';
            }} />
            <span className="text-xl font-extrabold bg-gradient-to-r from-fuchsia-600 via-purple-600 to-sky-600 bg-clip-text text-transparent">Family Task Assistant</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition-colors">Features</a>
            <a href="#how" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition-colors">How it works</a>
            <a href="#showcase" className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition-colors">Showcase</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="btn-ghost" onClick={() => navigate('/login')}>Login</button>
            <button className="btn-primary" onClick={() => navigate('/onboarding')}>Get Started</button>
          </div>
        </header>
        {/* Hero */}
        <main className="grid lg:grid-cols-2 gap-10 items-center" id="hero">
          <div className="space-y-5">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Organize your family tasks with clarity and fun</h1>
            <p className="text-neutral-700 dark:text-neutral-300">Assign chores, plan meals, track expenses, and never miss a reminder. Designed for families who want less chaos and more together time.</p>
            <div className="flex gap-3 mb-4">
              <button className="btn-primary" onClick={() => navigate('/onboarding')}>I'm New — Create a Room</button>
              <button className="btn-ghost" onClick={() => navigate('/login')}>I'm Existing — Login</button>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircleIcon className="w-5 h-5 text-emerald-500"/> Free to try, no setup</li>
              <li className="flex items-center gap-2"><CheckCircleIcon className="w-5 h-5 text-emerald-500"/> Works on desktop and mobile</li>
              <li className="flex items-center gap-2"><CheckCircleIcon className="w-5 h-5 text-emerald-500"/> Share room code or invite link</li>
            </ul>
          </div>
          <div className="w-full h-full rounded-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1200&auto=format&fit=crop"
              alt="Happy family organising chores together"
              className="w-full h-full object-cover"
              style={{ minHeight: '400px' }}
            />
          </div>
        </main>
        {/* Features */}
        <section id="features" className="mt-20 py-16 relative overflow-hidden bg-gradient-to-b from-white/50 to-white/0 dark:from-slate-900/50 dark:to-slate-900/0">
          {/* Background elements */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-fuchsia-500/5 rounded-full filter blur-3xl -z-10"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/5 rounded-full filter blur-3xl -z-10"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-600 to-blue-500 mb-4">
                Everything your family needs
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                Powerful features designed to simplify family life and keep everyone in sync
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard 
                icon={<UserGroupIcon className="w-6 h-6"/>} 
                title="Room Members" 
                desc="Invite your family with a code or link. Manage members easily." 
                delay={100}
              />
              <FeatureCard 
                icon={<CheckCircleIcon className="w-6 h-6"/>} 
                title="Tasks" 
                desc="Assign chores with due dates and notes. Track progress." 
                delay={200}
              />
              <FeatureCard 
                icon={<BellAlertIcon className="w-6 h-6"/>} 
                title="Reminders" 
                desc="Get timely notifications so nothing falls through the cracks." 
                delay={300}
              />
              <FeatureCard 
                icon={<CurrencyDollarIcon className="w-6 h-6"/>} 
                title="Expenses" 
                desc="Record and visualize family spending with charts." 
                delay={400}
              />
              <FeatureCard 
                icon={<Squares2X2Icon className="w-6 h-6"/>} 
                title="Meal Planner" 
                desc="Plan weekly meals and coordinate shopping lists." 
                delay={500}
              />
              <FeatureCard 
                icon={<CalendarDaysIcon className="w-6 h-6"/>} 
                title="Calendar" 
                desc="Realtime calendar with month navigation and date picking." 
                delay={600}
              />
            </div>
          </div>
          
          <style jsx global>{`
            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            
            .feature-card {
              will-change: transform, opacity;
            }
          `}</style>
        </section>

{/* FAQ */}
        <section id="faq" className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <FaqItem q="Is it free to use?" a="Yes, this demo is free to try. We can add plans later if needed." />
            <FaqItem q="How do I invite my family?" a="Create a room and share the code, link, or QR from the Room Created or Admin page." />
            <FaqItem q="Do you support multiple devices?" a="Yes. For realtime multi-device sync we can plug in Supabase/Firebase." />
            <FaqItem q="Can I change details later?" a="You can update preferences and room members any time from the app." />
          </div>
        </section>
        {/* How it works */}
        <section id="how" className="mt-16">
          <h2 className="text-2xl font-bold mb-6">How it works</h2>
          <ol className="grid md:grid-cols-3 gap-4">
            <StepCard step="1" title="Create your room" desc="Click Get Started, fill your name, email, and password. We’ll generate a code." />
            <StepCard step="2" title="Invite your family" desc="Share the invite link or QR. They can join with the code." />
            <StepCard step="3" title="Assign & track" desc="Use the dashboard to assign tasks, set reminders, and manage expenses." />
          </ol>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="mt-24 py-16 bg-gradient-to-br from-fuchsia-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">What Indian Families Say</h2>
              <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
                Join thousands of Indian families who have transformed their daily routines
              </p>
            </div>
            <TestimonialCarousel />
          </div>
        </section>

        {/* App Features Showcase */}
        <section id="showcase" className="mt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl font-bold mb-4">Experience the Power of Organization</h2>
            <p className="text-neutral-700 dark:text-neutral-300">
              See how our app transforms family coordination with intuitive features designed to make your life easier.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
            <div className="space-y-6">
              <div className="group relative p-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-fuchsia-500/10 dark:hover:shadow-fuchsia-500/5 border border-gray-200/70 dark:border-gray-700/50 hover:border-fuchsia-300/50 dark:hover:border-fuchsia-500/30 bg-white/50 dark:bg-slate-800/30 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-blue-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-fuchsia-100 dark:bg-fuchsia-900/50 flex items-center justify-center group-hover:bg-fuchsia-200 dark:group-hover:bg-fuchsia-800/70 transition-colors duration-300">
                    <UserGroupIcon className="w-5 h-5 text-fuchsia-600 dark:text-fuchsia-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400 transition-colors duration-300">Family Coordination Made Simple</h3>
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                      Keep everyone on the same page with shared tasks, calendars, and announcements.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="group relative p-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-500/5 border border-gray-200/70 dark:border-gray-700/50 hover:border-emerald-300/50 dark:hover:border-emerald-500/30 bg-white/50 dark:bg-slate-800/30 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center group-hover:bg-emerald-200 dark:group-hover:bg-emerald-800/70 transition-colors duration-300">
                    <CheckCircleIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">Task Management</h3>
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                      Assign, track, and complete chores with our intuitive task system. Set due dates and priorities.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="group relative p-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 border border-gray-200/70 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-500/30 bg-white/50 dark:bg-slate-800/30 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-sky-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-800/70 transition-colors duration-300">
                    <CurrencyDollarIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">Expense Tracking</h3>
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                      Monitor family expenses, split bills, and track shared costs with visual reports.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 rounded-xl overflow-hidden shadow-xl border border-gray-200/50 dark:border-white/10 bg-white/70 dark:bg-slate-800/70 p-4 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-fuchsia-500/10 dark:hover:shadow-fuchsia-500/5 hover:border-fuchsia-300/30 dark:hover:border-fuchsia-500/20">
                <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-sm">Family Dashboard</h4>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 rounded-full bg-fuchsia-500"></div>
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center p-2 bg-fuchsia-50 dark:bg-fuchsia-900/30 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-fuchsia-100 dark:bg-fuchsia-800/50 flex items-center justify-center mr-3">
                        <CheckCircleIcon className="w-4 h-4 text-fuchsia-600 dark:text-fuchsia-400" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">Weekly Chores</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">3/5 completed</div>
                      </div>
                      <div className="w-10 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-fuchsia-500" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-800/50 flex items-center justify-center mr-3">
                        <CurrencyDollarIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">Monthly Budget</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">$1,200/$2,000</div>
                      </div>
                      <div className="w-10 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-800/50 flex items-center justify-center mr-3">
                        <CalendarDaysIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">Upcoming Events</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">2 events today</div>
                      </div>
                      <div className="text-xs font-medium text-blue-600 dark:text-blue-400">View All</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 bg-gradient-to-br from-fuchsia-500/20 to-blue-500/20 rounded-2xl -z-10 blur-2xl" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-fuchsia-50 to-blue-50 dark:from-slate-800/50 dark:to-slate-900/50 rounded-2xl p-8 md:p-12">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-xl font-bold mb-4">Ready to transform your family's organization?</h3>
              <p className="text-neutral-700 dark:text-neutral-300 mb-6 max-w-2xl mx-auto">
                Join thousands of families who have already simplified their lives with our app.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => navigate('/onboarding')}
                  className="btn-primary px-6 py-3 text-base"
                >
                  Get Started for Free
                </button>
                <button 
                  onClick={() => {
                    const element = document.getElementById('features');
                    element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-ghost px-6 py-3 text-base"
                >
                  See How It Works
                </button>
              </div>
            </div>
          </div>
          {/* Pricing section removed */}
        </section>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-white/60 dark:border-white/10 text-sm text-neutral-600 dark:text-neutral-300">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 font-semibold">
                <img 
                src={logo} 
                alt="logo" 
                className="w-6 h-6" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNMTEuNjQgMjFoLjM2YTExIDExIDAgMCAwIDAtNC44OCAxIDEgMCAwIDAtMS45NCAwIDggOCAwIDAgMSAwIDQuNDggMSAxIDAgMCAwIC45NS43NnptLTYuNzctMThhMSAxIDAgMCAxIC4xNi0yIDkuOTMgOS45MyAwIDAgMCAtMi4yNC4yNiAxIDEgMCAwIDEtLjkyLS42IDEgMSAwIDAgMSAuNTUtMS4zIDExLjg0IDExLjg0IDAgMCAxIDIuODgtLjMyIDEgMSAwIDAgMSAxIC45N3ptMTYuNSAwYTEgMSAwIDAgMS0xLS45NyAxMS44NCAxMS44NCAwIDAgMSAyLjg4LjMyIDEgMSAwIDAgMS0uMzcgMS45NSAxIDEgMCAwIDEtLjkyLS4wNiA5LjkzIDkuOTMgMCAwIDAtMi4yNC0uMjYgMS4wNSAxLjA1IDAgMCAxLS4zNS0wLjA2ek0yMiAxM2ExIDEgMCAwIDEtLjY0LS45MyA5IDkgMCAwIDAtMS00LjE5IDEgMSAwIDAgMSAuMzctMS4yOCAxIDEgMCAwIDEgMS4zNy4yN0ExMSA5Ljg5IDAgMCAxIDI0IDEyYTEgMSAwIDAgMS0uNjQuOTMgMSAxIDAgMCAxLTEuMTYtLjM3QTEgMSAwIDAgMSAyMiAxM3ptLTguNzctMi4yNGExIDEgMCAwIDAtMS4yLTEuNTkgNyA3IDAgMCAwLTMgMy4wNiAxIDEgMCAwIDAgMS44OS42NyA1IDUgMCAwIDEgMi4zMS0yLjE0ek0xMy42NyA0YTEgMSAwIDAgMC0xLjkgMGMwIC4yIDAtLjIgMCAwYTEwLjE1IDEwLjE1IDAgMCAxIDIuMTMgMyA3Ljg5IDcuODkgMCAwIDEgLjY1IDIuNjcgMSAxIDAgMSAwIDIgMGE5LjY1IDkuNjUgMCAwIDAtLjgxLTMuNzUgMTIuMTQgMTIuMTQgMCAwIDAtMi4wNy0zLjI3ek04LjA4IDkuMTRhMSAxIDAgMCAwLS4zNyAxLjQgNSA1IDAgMCAxIDIuMzEgMi4xNCwxIDEgMCAwIDAgMS4yLTEuNTksNyA3IDAgMCAwLTMuMTQtMS45NUEuOTQuOTQgMCAwIDAgOC4wOCA5LjE0ek0xMiAxM2ExIDEgMCAwIDAtMSAxdjFhMSAxIDAgMCAwIDIgMHYtMWExIDEgMCAwIDAtMS0xem0tOS43NS0uNjVhMSAxIDAgMCAwLTEuMTYuMzcsMSAxIDAgMCAwIC4yNCAxLjM5IDkuODggOS44OCAwIDAgMSAyLjEzIDIuNzEsMSAxIDAgMSAwIDEuODktLjY3IDcuODkgNy44OSAwIDAgMC0xLjctMi4yIDEgMSAwIDAgMS0xLjQtLjE5eiIgY2xhc3M9ImNvbG9yQ3VycmVudENvbG9yIj48L3BhdGg+PC9zdmc+';
                }}
              /> Family Task Assistant
              </div>
              <p className="mt-2">A simple way to keep your family organized and in sync.</p>
            </div>
            <div>
              <div className="font-semibold mb-1">Product</div>
              <ul className="space-y-1">
                <li><a href="#features" className="hover:underline">Features</a></li>
                <li><a href="#how" className="hover:underline">How it works</a></li>
                <li><a href="#screens" className="hover:underline">Screens</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-1">Get started</div>
              <ul className="space-y-1">
                <li><button className="underline" onClick={() => navigate('/onboarding')}>Create your room</button></li>
                <li><button className="underline" onClick={() => navigate('/login')}>Login</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-xs">© {new Date().getFullYear()} Family Task Assistant. All rights reserved.</div>
        </footer>
      </div>
    </div>
  )
}
function FeatureCard({ icon, title, desc, delay = 0 }) {
  return (
    <div 
      className="group relative p-0.5 rounded-2xl overflow-hidden"
      style={{
        animation: `fadeInUp 0.6s ease-out ${delay}ms forwards`,
        opacity: 0,
        transform: 'translateY(20px)'
      }}
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/15 via-purple-500/15 to-blue-500/15 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
      <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/20 to-blue-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500 -z-20"></div>
      
      <div className="relative p-6 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl h-full transition-all duration-500 ease-in-out transform group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-fuchsia-500/10 dark:group-hover:shadow-fuchsia-500/5">
        <div className="relative z-10">
          {/* Animated icon container */}
          <div className="relative w-12 h-12 mb-4">
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/20 to-blue-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            <div className="w-full h-full rounded-xl bg-white dark:bg-slate-800 border border-white/60 dark:border-slate-700/50 flex items-center justify-center group-hover:border-fuchsia-200 dark:group-hover:border-fuchsia-500/30 transition-all duration-300">
              {React.cloneElement(icon, {
                className: `${icon.props.className} text-fuchsia-600 dark:text-fuchsia-400 group-hover:scale-110 transition-transform duration-300`
              })}
            </div>
            {/* Pulsing dot */}
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-fuchsia-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="absolute inset-0 rounded-full bg-fuchsia-400 animate-ping opacity-75"></span>
            </span>
          </div>
          
          <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400 transition-colors duration-300 flex items-center">
            {title}
            <svg 
              className="w-4 h-4 ml-2 text-fuchsia-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-800 dark:group-hover:text-gray-200">
            {desc}
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-fuchsia-500/10 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-700 -z-10"></div>
        <div className="absolute -top-2 -left-2 w-8 h-8 bg-blue-500/10 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 -z-10"></div>
      </div>
    </div>
  )
}

function StepCard({ step, title, desc }) {
  return (
    <li className="group relative p-0.5 rounded-2xl overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/15 via-purple-500/15 to-blue-500/15 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
      <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/20 to-blue-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500 -z-20"></div>
      
      <div className="relative p-7 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl h-full transition-all duration-500 ease-in-out transform group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-fuchsia-500/10 dark:group-hover:shadow-fuchsia-500/5">
        <div className="relative z-10">
          <div className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400 mb-3 transition-colors duration-300 group-hover:scale-105 group-hover:translate-x-1 inline-block">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-fuchsia-100 dark:bg-fuchsia-900/50 text-fuchsia-600 dark:text-fuchsia-400 mr-2 group-hover:bg-fuchsia-600 group-hover:text-white transition-all duration-300">
              {step}
            </span>
            Step {step}
          </div>
          <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400 transition-colors duration-300 flex items-center">
            {title}
            <svg 
              className="w-4 h-4 ml-2 text-fuchsia-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-800 dark:group-hover:text-gray-200">
            {desc}
          </p>
        </div>
        
        {/* Hover effect elements */}
        <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-fuchsia-500/10 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-700 -z-10"></div>
        <div className="absolute -top-2 -left-2 w-8 h-8 bg-blue-500/10 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 -z-10"></div>
      </div>
    </li>
  )
}

function ScreenshotCard({ src }) {
  return (
    <div className="card overflow-hidden p-0">
      <img 
        src={src} 
        alt="App screenshot" 
        className="w-full h-full object-cover"
        style={{ minHeight: '300px' }}
      />
    </div>
  );
}

function TestimonialCard({ name, role, quote, rating, image }) {
  return (
    <div className="h-full px-2">
      <div 
        className="group relative p-10 h-full flex flex-col bg-white/95 dark:bg-slate-800/97 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 ease-in-out border-2 border-transparent hover:border-fuchsia-300/50 dark:hover:border-fuchsia-500/30 transform hover:-translate-y-2 hover:scale-[1.02]"
        style={{ minHeight: '450px' }}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 via-purple-500/10 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
        <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/20 to-blue-500/20 rounded-3xl blur-lg opacity-0 group-hover:opacity-40 transition-all duration-500 -z-20"></div>
        
        <div className="flex-1">
          <div className="flex items-center mb-8">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={`w-8 h-8 ${i < rating ? 'text-yellow-400' : 'text-gray-200 dark:text-slate-600'} transition-transform duration-300 group-hover:scale-110`}
                style={{ transitionDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
          <p className="text-gray-700 dark:text-gray-300 text-xl leading-relaxed mb-10 font-light group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">"{quote}"</p>
        </div>
        
        <div className="flex items-center pt-8 border-t-2 border-gray-100 dark:border-slate-700 group-hover:border-fuchsia-100 dark:group-hover:border-fuchsia-500/20 transition-all duration-300">
          <div className="relative group-hover:scale-105 transition-transform duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 blur-md -z-10 transition-opacity duration-500"></div>
            <img
              className="h-20 w-20 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-xl group-hover:shadow-2xl transition-all duration-500"
              src={image}
              alt={name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=fuchsia-600&color=fff&size=160`;
              }}
            />
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-fuchsia-500 to-blue-500 rounded-full p-1.5 shadow-xl group-hover:scale-110 transform transition-all duration-300">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
              </svg>
            </div>
          </div>
          <div className="ml-6 transform group-hover:translate-x-1 transition-transform duration-300">
            <div className="font-bold text-2xl text-gray-900 dark:text-white group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400 transition-colors duration-300">{name}</div>
            <div className="text-lg text-fuchsia-600/90 dark:text-fuchsia-400/90 font-medium mt-1">{role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Mother of two, Mumbai",
      quote: "This app has completely transformed our family's routine. The kids love earning points and checking off their tasks. The visual progress tracking makes it fun and engaging for them. We've seen a 70% improvement in completing weekly chores since we started using it. The interface is intuitive and the customer support is exceptional!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces"
    },
    {
      name: "Rahul Patel",
      role: "Working father, Bangalore",
      quote: "As a busy professional, I was skeptical at first, but this app has been a game-changer. The expense tracking feature helps us save money and the shared calendar keeps our family organized. The kids love the reward system and we love the peace of mind. It's brought our family closer together and reduced so much stress in our daily lives.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces"
    },
    {
      name: "Ananya Gupta",
      role: "Student, 14 years, Delhi",
      quote: "I was never good at keeping track of my tasks before, but this app makes it so easy! I love how I can see all my assignments and chores in one place. The reminders are super helpful and I love earning points for completing tasks. My parents and I don't argue about chores anymore because everything is clearly assigned and tracked.",
      rating: 4,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces"
    },
    {
      name: "Vikram Singh",
      role: "Father of three, Pune",
      quote: "The family calendar has been revolutionary for us. Between school events, work meetings, and family time, we were constantly double-booking ourselves. The color-coding makes it easy to see everyone's schedule at a glance. The kids love checking off their tasks and we love the automatic reminders. It's made our family life so much smoother!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces"
    },
    {
      name: "Meera Krishnan",
      role: "Homemaker, Chennai",
      quote: "The meal planning feature alone is worth the subscription! I've saved so much time and money on groceries. The whole family can add meal requests and I can plan our weekly menu in minutes. The shopping list feature is a lifesaver. This app has truly transformed how we manage our household and brought us closer as a family.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=faces"
    },
    {
      name: "Arjun Kapoor",
      role: "Working parent, Hyderabad",
      quote: "The family task management system is brilliant! It's helped us establish a better routine with our kids. The chore assignment feature is so simple to use, and the kids love the visual progress. We've seen a huge improvement in their responsibility levels since we started using this app. The ability to set recurring tasks is a game-changer!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=faces"
    }
  ];

  // Calculate the number of pages needed (2 testimonials per page)
  const totalPages = Math.ceil(testimonials.length / 2);
  
  // Get current pair of testimonials
  const getCurrentTestimonials = () => {
    const startIndex = currentIndex * 2;
    return testimonials.slice(startIndex, startIndex + 2);
  };

  const nextSlide = () => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex(prevIndex => (prevIndex - 1 + totalPages) % totalPages);
  };

  // Auto-rotate testimonials
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [currentIndex, isPaused]);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        {getCurrentTestimonials().map((testimonial, index) => (
          <div key={`${testimonial.name}-${index}`} className="w-full">
            <TestimonialCard {...testimonial} />
          </div>
        ))}
      </div>
      
      <div className="flex justify-center mt-10 space-x-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'w-6 bg-fuchsia-600 dark:bg-fuchsia-400'
                : 'w-3 bg-gray-300 dark:bg-slate-600 hover:bg-gray-400 dark:hover:bg-slate-500'
            }`}
            aria-label={`Go to testimonial set ${index + 1}`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          />
        ))}
      </div>
      
      <button 
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white dark:bg-slate-800 p-2 rounded-full shadow-lg hover:bg-fuchsia-50 dark:hover:bg-slate-700 transition-colors z-10"
        aria-label="Previous testimonial"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <ChevronLeftIcon className="w-6 h-6 text-fuchsia-600 dark:text-fuchsia-400" />
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white dark:bg-slate-800 p-2 rounded-full shadow-lg hover:bg-fuchsia-50 dark:hover:bg-slate-700 transition-colors z-10"
        aria-label="Next testimonial"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <ChevronRightIcon className="w-6 h-6 text-fuchsia-600 dark:text-fuchsia-400" />
      </button>
    </div>
  );
}

function FaqItem({ q, a }) {
  return (
    <details className="card p-4">
      <summary className="font-semibold cursor-pointer">{q}</summary>
      <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{a}</p>
    </details>
  )
}
