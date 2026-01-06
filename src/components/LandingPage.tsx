import { Camera, Edit3, Shield, TrendingDown } from 'lucide-react';

interface LandingPageProps {
  onUploadClick: () => void;
  onManualEntryClick: () => void;
}

export function LandingPage({ onUploadClick, onManualEntryClick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-16">
        <header className="text-center mb-12 sm:mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-emerald-500 p-4 rounded-2xl shadow-lg">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-4">
            Automotive Deal Checker
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl text-slate-600 font-light">
            Were You Screwed or Not?
          </h2>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Upload your contract or enter details manually - find out in seconds if you overpaid
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-4xl mx-auto">
          <button
            onClick={onUploadClick}
            className="group relative bg-white hover:bg-emerald-50 border-2 border-slate-200 hover:border-emerald-500 rounded-2xl p-8 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-emerald-100 group-hover:bg-emerald-500 p-4 rounded-xl mb-4 transition-colors">
                <Camera className="w-10 h-10 text-emerald-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Upload Contract Photo
              </h3>
              <p className="text-slate-600">
                Take a photo of your finance contract and we'll extract the details
              </p>
              <span className="mt-4 inline-block px-4 py-2 bg-emerald-500 group-hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors">
                Coming Soon
              </span>
            </div>
          </button>

          <button
            onClick={onManualEntryClick}
            className="group relative bg-white hover:bg-blue-50 border-2 border-slate-200 hover:border-blue-500 rounded-2xl p-8 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 group-hover:bg-blue-500 p-4 rounded-xl mb-4 transition-colors">
                <Edit3 className="w-10 h-10 text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Enter Details Manually
              </h3>
              <p className="text-slate-600">
                Fill out a simple form with your deal details
              </p>
              <span className="mt-4 inline-block px-4 py-2 bg-blue-500 group-hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors">
                Get Started
              </span>
            </div>
          </button>
        </div>

        <section className="max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-semibold text-slate-900 mb-6 text-center">
            How This Works
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl font-bold text-blue-500 mb-2">1</div>
              <h4 className="font-semibold text-slate-900 mb-2">Enter Your Deal</h4>
              <p className="text-sm text-slate-600">
                Provide your vehicle and financing details
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl font-bold text-blue-500 mb-2">2</div>
              <h4 className="font-semibold text-slate-900 mb-2">We Analyze</h4>
              <p className="text-sm text-slate-600">
                Compare your prices to fair market rates
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl font-bold text-blue-500 mb-2">3</div>
              <h4 className="font-semibold text-slate-900 mb-2">Get Results</h4>
              <p className="text-sm text-slate-600">
                See exactly where you overpaid
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl font-bold text-blue-500 mb-2">4</div>
              <h4 className="font-semibold text-slate-900 mb-2">Learn</h4>
              <p className="text-sm text-slate-600">
                Understand what to avoid next time
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-semibold text-slate-900 mb-4 text-center">
            Why We Built This
          </h3>
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-700 leading-relaxed mb-4">
              Car dealers deserve to make a fair profit for their services. They provide inventory,
              financing access, and convenience that has real value.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              However, when profit comes from confusion and exploitation rather than service,
              that's wrong. Many buyers overpay thousands of dollars because they don't know what's fair.
            </p>
            <p className="text-slate-700 leading-relaxed font-medium text-blue-600">
              Our goal: Arm consumers with knowledge so they can make informed decisions.
            </p>
          </div>
        </section>

        <section className="bg-slate-800 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <Shield className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Your Privacy Matters
              </h3>
              <p className="text-slate-300 leading-relaxed">
                We don't store your contract or personal information. All analysis happens in real-time,
                and your data is deleted immediately after. No email required. Completely anonymous.
              </p>
            </div>
          </div>
        </section>
      </div>

      <footer className="bg-slate-900 text-slate-400 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-6 mb-4">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <span>•</span>
            <a href="https://demohunter.io" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              DemoHunter.io
            </a>
          </div>
          <p className="text-sm">
            Free tool for consumer protection. Not legal advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
