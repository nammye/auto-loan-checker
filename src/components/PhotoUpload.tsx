import { ArrowLeft, Upload, Camera } from 'lucide-react';

interface PhotoUploadProps {
  onBack: () => void;
}

export function PhotoUpload({ onBack }: PhotoUploadProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-emerald-100 p-6 rounded-2xl">
              <Camera className="w-16 h-16 text-emerald-600" />
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Photo Upload Coming Soon
          </h2>

          <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
            We're working on advanced OCR technology to automatically extract your contract details
            from photos. This feature will be available soon!
          </p>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-slate-900 mb-3">What we're building:</h3>
            <ul className="text-left space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>Automatic extraction of vehicle details (year, make, model)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>Recognition of financing terms (APR, monthly payment, loan term)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>Detection of all add-ons and dealer fees</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>Support for various contract formats from different dealerships</span>
              </li>
            </ul>
          </div>

          <p className="text-slate-600 mb-4">
            For now, please use the manual entry option
          </p>

          <button
            onClick={onBack}
            className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-colors"
          >
            Go to Manual Entry
          </button>

          <div className="mt-8 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">
              Want to help build this feature?{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                Contribute on GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
