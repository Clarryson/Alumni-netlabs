import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-indigo-500/10 to-blue-600/15"></div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="font-bold text-4xl sm:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600">
            AlumniNetLabs
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Solar-powered, offline-first networking labs that run even when the grid doesn't.
            Master real CCNA skills — routing, switching, subnetting — from your village, no data bundle required.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/modules"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-transform transform hover:-translate-y-1 shadow-lg"
            >
              Start Learning
            </Link>
            <Link
              href="/analogies"
              className="border border-blue-600 hover:bg-blue-50 text-blue-600 hover:text-blue-700 font-semibold py-3 px-8 rounded-lg transition-transform transform hover:-translate-y-1"
            >
              Explore Analogies
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-gray-100">
            Why Choose AlumniNetLabs?
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2"
                    d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
                100% Free & Open
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                No hidden costs, no ads, no tracking. Completely free networking education for everyone, everywhere.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2"
                    d="M12 8v4l3 3"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
                Works Offline First
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Download once, learn anywhere. Perfect for rural areas with limited or no internet connectivity.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2"
                    d="M9 12l2 2 4-4M7.205 7.65l1.148-2.058A2.072 2.072 0 018.056 3.94a2.072 2.072 0 011.32.64l1.198.67a2.072 2.072 0 01.257 1.708l-1.226.694a2.072 2.072 0 01-.76 1.37l-.314 1.745a2.072 2.072 0 01-1.28.926A2.062 2.062 0 013.94 11.2a2.072 2.072 0 00-.46 1.36"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
                Solar Powered Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Designed to run on low-power devices, perfect for solar-powered setups in off-grid locations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Preview */}
      <section className="relative py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-gray-100">
            Complete CCNA 200-301 Curriculum
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-16 max-w-3xl mx-auto">
            All 17 modules covering the full CCNA exam blueprint with hands-on labs, analogies, and real-world scenarios.
          </p>

          {/* Module Cards Preview */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Module 1 Preview */}
            <Link href="/modules/1" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow hover:-translate-y-1 group-hover:scale-[1.02]">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <span className="text-xl font-bold">01</span>
                  </div>
                  <div className="ml-5 flex-1">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100">Network Fundamentals</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      Learn the basics of networking: OSI model, TCP/IP, IP addressing, and network devices.
                    </p>
                    <div className="mt-3 flex items-center text-xs">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full">6% Exam Weight</span>
                      <span className="mx-2">•</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded-full">Labs Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Module 2 Preview */}
            <Link href="/modules/2" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow hover:-translate-y-1 group-hover:scale-[1.02]">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <span className="text-xl font-bold">02</span>
                  </div>
                  <div className="ml-5 flex-1">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100">Network Access</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      Ethernet switching, VLANs, wireless LANs, and spanning tree protocol.
                    </p>
                    <div className="mt-3 flex items-center text-xs">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full">20% Exam Weight</span>
                      <span className="mx-2">•</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded-full">Labs Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Module 3 Preview */}
            <Link href="/modules/3" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow hover:-translate-y-1 group-hover:scale-[1.02]">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <span className="text-xl font-bold">03</span>
                  </div>
                  <div className="ml-5 flex-1">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100">IP Connectivity</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      Routing principles, static routing, OSPF, and IPv6 addressing.
                    </p>
                    <div className="mt-3 flex items-center text-xs">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full">25% Exam Weight</span>
                      <span className="mx-2">•</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded-full">Labs Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/modules"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-transform transform hover:-translate-y-1 shadow-lg"
            >
              Browse All 17 Modules
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">
            Ready to Start Your CCNA Journey?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Join thousands of students who have mastered networking skills through hands-on, offline-first learning.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              href="/modules"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-transform transform hover:-translate-y-1 shadow-lg"
            >
              Start Learning Now
            </Link>
            <Link
              href="#"
              className="flex-1 border border-blue-600 hover:bg-blue-50 text-blue-600 hover:text-blue-700 font-semibold py-4 px-8 rounded-lg transition-transform transform hover:-translate-y-1"
            >
              Learn How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-6 py-10">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              © 2026 AlumniNetLabs. Networking education for everyone, everywhere.
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">Privacy</a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">Terms</a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}