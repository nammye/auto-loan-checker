import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { ManualEntryForm } from './components/ManualEntryForm';
import { PhotoUpload } from './components/PhotoUpload';
import { ResultsDisplay } from './components/ResultsDisplay';
import { supabase } from './lib/supabase';
import { analyzeDeal } from './lib/analysisEngine';
import { DealInput, DealAnalysis, AddOnReferencePrice, StateRegulation, InterestRateBenchmark } from './types';

type View = 'landing' | 'photo-upload' | 'manual-entry' | 'results';

function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [dealInput, setDealInput] = useState<DealInput | null>(null);
  const [analysis, setAnalysis] = useState<DealAnalysis | null>(null);
  const [referencePrices, setReferencePrices] = useState<AddOnReferencePrice[]>([]);
  const [stateRegulations, setStateRegulations] = useState<StateRegulation[]>([]);
  const [rateBenchmarks, setRateBenchmarks] = useState<InterestRateBenchmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadReferenceData();
  }, []);

  const loadReferenceData = async () => {
    try {
      const [pricesResult, statesResult, ratesResult] = await Promise.all([
        supabase.from('add_on_reference_prices').select('*'),
        supabase.from('state_regulations').select('*'),
        supabase.from('interest_rate_benchmarks').select('*').order('min_score', { ascending: true })
      ]);

      if (pricesResult.data) setReferencePrices(pricesResult.data);
      if (statesResult.data) setStateRegulations(statesResult.data);
      if (ratesResult.data) setRateBenchmarks(ratesResult.data);
    } catch (error) {
      console.error('Error loading reference data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDealSubmit = async (input: DealInput) => {
    setDealInput(input);

    const stateReg = stateRegulations.find(
      s => s.state_code === input.state
    ) || null;

    const dealAnalysis = analyzeDeal(
      input,
      referencePrices,
      stateReg,
      rateBenchmarks
    );

    setAnalysis(dealAnalysis);

    await supabase.from('analysis_results').insert({
      vehicle_year: input.vehicle.year,
      vehicle_make: input.vehicle.make,
      vehicle_model: input.vehicle.model,
      total_markup_percent: dealAnalysis.overallMarkupPercent,
      overall_grade: dealAnalysis.overallGrade,
      flagged_items_count: dealAnalysis.addOnAnalyses.filter(
        a => a.severity !== 'fair'
      ).length
    });

    setCurrentView('results');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-slate-600">Loading reference data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {currentView === 'landing' && (
        <LandingPage
          onUploadClick={() => setCurrentView('photo-upload')}
          onManualEntryClick={() => setCurrentView('manual-entry')}
        />
      )}
      {currentView === 'photo-upload' && (
        <PhotoUpload onBack={() => setCurrentView('landing')} />
      )}
      {currentView === 'manual-entry' && (
        <ManualEntryForm
          onBack={() => setCurrentView('landing')}
          onSubmit={handleDealSubmit}
        />
      )}
      {currentView === 'results' && analysis && dealInput && (
        <ResultsDisplay
          analysis={analysis}
          dealInput={dealInput}
          onBack={() => {
            setCurrentView('landing');
            setAnalysis(null);
            setDealInput(null);
          }}
        />
      )}
    </>
  );
}

export default App;
