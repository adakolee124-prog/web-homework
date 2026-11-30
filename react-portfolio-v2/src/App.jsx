import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tight text-sky-400">
          Adakole.dev
        </Link>
        <div className="space-x-6 font-medium">
          <Link to="/" className="hover:text-sky-400 transition">Home</Link>
          <Link to="/projects" className="hover:text-sky-400 transition">Projects</Link>
          <Link to="/contact" className="hover:text-sky-400 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

function HomePage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20 text-center">
      <span className="bg-sky-100 text-sky-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
        Frontend Web Developer
      </span>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mt-6 leading-tight">
        Hi, I'm Adakole. I build modern web applications with React.
      </h1>
      <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
        Welcome to version 2 of my developer portfolio—upgraded with React components, client-side routing via React Router, and Tailwind CSS.
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <Link to="/projects" className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition">
          Explore Projects
        </Link>
        <Link to="/contact" className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold px-6 py-3 rounded-lg transition">
          Get in Touch
        </Link>
      </div>
    </section>
  );
}

function ProjectsPage() {
  const projects = [
    {
      title: 'Weather Forecast App',
      tech: 'JavaScript • REST API • Async/Await',
      desc: 'Real-time global weather lookup with a 5-day forecast and loading states.',
      url: 'https://vercel.app',
    },
    {
      title: 'Movie & Show Search',
      tech: 'JavaScript • Debouncing • CSS Grid',
      desc: 'Live catalog search with debounced input handling and an interactive details modal.',
      url: 'https://vercel.app',
    },
    {
      title: 'GitHub Profile Viewer',
      tech: 'GitHub REST API • Promise.all',
      desc: 'Inspects developer profiles, follower stats, and latest public repositories.',
      url: 'https://vercel.app',
    },
    {
      title: 'REST Countries Explorer',
      tech: 'REST Countries v3.1 API',
      desc: 'Displays official country flags, populations, currencies, and languages.',
      url: 'https://vercel.app',
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-14">
      <h2 className="text-3xl font-bold text-slate-900 text-center">Featured Projects</h2>
      <p className="text-slate-600 text-center mt-2 mb-10">
        A collection of interactive applications built and deployed from scratch.
      </p>
      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((proj, index) => (
          <div key={index} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-sky-600">{proj.tech}</span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">{proj.title}</h3>
              <p className="text-slate-600 mt-2 text-sm leading-relaxed">{proj.desc}</p>
            </div>
            <div className="mt-6">
              <a href={proj.url} target="_blank" rel="noreferrer" className="inline-block text-sm font-semibold text-sky-600 hover:text-sky-800">
                View Live Demo &rarr;
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="max-w-xl mx-auto px-6 py-14">
      <h2 className="text-3xl font-bold text-slate-900 text-center">Contact Me</h2>
      <p className="text-slate-600 text-center mt-2 mb-8">
        Send a message directly through this React-powered form.
      </p>
      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl text-center">
          <p className="font-bold text-lg">✅ Message Sent!</p>
          <p className="text-sm mt-1">Thanks for reaching out. I will get back to you soon.</p>
          <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold text-emerald-700 underline">
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
            <input type="text" required placeholder="Adakole" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-sky-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
            <input type="email" required placeholder="you@example.com" className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-sky-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Message</label>
            <textarea rows="4" required placeholder="Tell me about your project..." className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-sky-500"></textarea>
          </div>
          <button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition cursor-pointer">
            Send Message
          </button>
        </form>
      )}
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
        <footer className="bg-white border-t border-slate-200 text-center py-6 text-sm text-slate-500">
          &copy; 2026 Adakole. Built with React, React Router & Tailwind CSS.
        </footer>
      </div>
    </BrowserRouter>
  );
}
