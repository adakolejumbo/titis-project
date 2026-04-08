'use client';

import { ArrowRight, Scale, Users, Home as HomeIcon, Briefcase, Heart, ExternalLink } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Justice Inequality Advocacy</h1>
          <div className="flex gap-8 text-sm text-slate-600">
            <a href="#problem" className="hover:text-slate-900 transition">Problem</a>
            <a href="#solution" className="hover:text-slate-900 transition">Solution</a>
            <a href="#action" className="hover:text-slate-900 transition">Take Action</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-6xl font-bold text-slate-900 leading-tight mb-6 tracking-tight">
              Justice Shouldn't Depend on Income
            </h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl">
              Low-income individuals are criminalized for survival. It's time to address the root causes of poverty-related crime and build a justice system that prioritizes support over punishment.
            </p>
            <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm">
              Learn About Our Solution <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section id="problem" className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">The Challenge</span>
            <h3 className="text-4xl font-bold text-slate-900 mt-2">Inequality at Every Level</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Survival Becomes Crime</h4>
                <p className="text-slate-600 leading-relaxed">
                  When people lack access to food, housing, or employment, they often turn to survival-based actions like theft. Yet the justice system treats these acts as crimes deserving punishment, not as indicators of systemic failure.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Punishment Without Prevention</h4>
                <p className="text-slate-600 leading-relaxed">
                  After incarceration, individuals face limited resources for housing, employment, or social services. Without support, they return to the same conditions that led to crime, creating a cycle of criminalization rather than rehabilitation.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Systemic Neglect</h4>
                <p className="text-slate-600 leading-relaxed">
                  Measures like day fines are designed to help low-income offenders but often fail in practice. The justice system rarely addresses the root causes: poverty, homelessness, unemployment, and lack of access to essential services.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Overrepresentation</h4>
                <p className="text-slate-600 leading-relaxed">
                  People living in poverty are overrepresented in crime statistics and the criminal justice system. This reflects not criminal intent, but the desperation of survival without adequate social support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section id="solution" className="py-24 bg-blue-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Our Proposal</span>
            <h3 className="text-4xl font-bold text-slate-900 mt-2">A Specialized Legal Support Team</h3>
            <p className="text-xl text-slate-600 mt-4 max-w-2xl">
              Rather than defaulting to incarceration, we propose a dedicated team within the justice system focused on identifying and supporting low-income offenders.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Scale size={28} className="text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-3">Assess & Identify</h4>
              <p className="text-slate-600 leading-relaxed">
                Review cases to determine if crimes are driven by necessity. Recognize the difference between criminal intent and survival-based actions.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Users size={28} className="text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-3">Recommend Alternatives</h4>
              <p className="text-slate-600 leading-relaxed">
                Propose diversion programs, community service, and restorative justice over incarceration where appropriate and safe.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Heart size={28} className="text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-3">Connect to Resources</h4>
              <p className="text-slate-600 leading-relaxed">
                Link individuals to housing, employment programs, mental health services, and social support tailored to their needs.
              </p>
            </div>
          </div>

          {/* Support Types */}
          <div className="mt-16 grid md:grid-cols-3 gap-6 bg-white p-8 rounded-xl border border-slate-200">
            <div className="flex items-start gap-4">
              <HomeIcon className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h5 className="font-semibold text-slate-900 mb-1">Housing Support</h5>
                <p className="text-sm text-slate-600">Stable housing as a foundation for reintegration and stability</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Briefcase className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h5 className="font-semibold text-slate-900 mb-1">Employment Programs</h5>
                <p className="text-sm text-slate-600">Job training and placement to build economic independence</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Heart className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h5 className="font-semibold text-slate-900 mb-1">Social Services</h5>
                <p className="text-sm text-slate-600">Access to healthcare, counseling, and community resources</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advocacy & Real-World Context */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Advocacy in Action</span>
            <h3 className="text-4xl font-bold text-slate-900 mt-2">Real Organizations, Real Change</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-blue-50 p-10 rounded-xl border border-blue-200">
              <h4 className="text-xl font-semibold text-slate-900 mb-4">Access to Rights and Justice Advocacy Association (ARJAA)</h4>
              <p className="text-slate-700 leading-relaxed mb-6">
                Organizations like ARJAA work tirelessly to improve access to justice for vulnerable populations. Their mission centers on ensuring that low-income individuals, marginalized communities, and those experiencing systemic barriers can navigate the legal system with support and dignity.
              </p>
              <p className="text-slate-600 text-sm">
                Their advocacy demonstrates that change is possible when dedicated teams focus on bridging the gap between legal systems and human needs.
              </p>
            </div>

            <div className="bg-slate-50 p-10 rounded-xl border border-slate-200">
              <h4 className="text-xl font-semibold text-slate-900 mb-4">Why This Matters</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">→</span>
                  <span className="text-slate-700"><strong>Reduce Recidivism:</strong> Addressing root causes prevents repeat offenses</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">→</span>
                  <span className="text-slate-700"><strong>Fairness:</strong> Justice based on circumstances, not income</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">→</span>
                  <span className="text-slate-700"><strong>Long-term Solutions:</strong> Build stability instead of cycles</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">→</span>
                  <span className="text-slate-700"><strong>Public Safety:</strong> Rehabilitation protects communities better than incarceration alone</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-300 uppercase tracking-wide">Why It Matters</span>
            <h3 className="text-4xl font-bold mt-2">Building a Just System</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xl font-semibold mb-4">The Current Reality</h4>
              <p className="text-slate-200 leading-relaxed">
                Millions of people cycle through the criminal justice system because the root causes of their actions—poverty, homelessness, unemployment—are never addressed. We treat symptoms, not causes. We punish desperation, not crime.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4">A Better Path Forward</h4>
              <p className="text-slate-200 leading-relaxed">
                Imagine a justice system that recognizes poverty-driven crime and responds with compassion and practical support. One where people are given the tools to build stable lives, not just locked away.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="action" className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold text-slate-900 mb-6">Start the Conversation</h3>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            Awareness drives change. Share this message with your community, engage in conversations about justice reform, and advocate for systems that address poverty rather than criminalize it.
          </p>

          <div className="space-y-4">
            <button className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-10 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Share This Advocacy <ExternalLink size={20} />
            </button>
            <p className="text-sm text-slate-500 mt-6">
              This project was developed as part of SGJS 100: Social Justice and Governance
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>Justice Inequality Advocacy Project</p>
          <p>Building a more equitable justice system, one conversation at a time.</p>
        </div>
      </footer>
    </div>
  );
}
