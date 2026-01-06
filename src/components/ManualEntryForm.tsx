import { useState } from 'react';
import { ArrowLeft, Plus, X, HelpCircle } from 'lucide-react';
import { DealInput, AddOn } from '../types';

interface ManualEntryFormProps {
  onBack: () => void;
  onSubmit: (data: DealInput) => void;
}

const COMMON_ADDONS = [
  'Extended Warranty',
  'GAP Insurance',
  'Paint Protection',
  'Fabric Protection',
  'VIN Etching',
  'Nitrogen Tire Fill',
  'Wheel Locks',
  'Window Tinting',
  'Floor Mats',
  'Maintenance Package',
  'Tire & Wheel Protection',
  'Key Replacement Insurance',
  'Security System',
  'Dent & Ding Protection'
];

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

export function ManualEntryForm({ onBack, onSubmit }: ManualEntryFormProps) {
  const [year, setYear] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [downPayment, setDownPayment] = useState('0');
  const [tradeInValue, setTradeInValue] = useState('0');
  const [amountFinanced, setAmountFinanced] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTermMonths, setLoanTermMonths] = useState('');
  const [monthlyPayment, setMonthlyPayment] = useState('');
  const [state, setState] = useState('');
  const [docFee, setDocFee] = useState('');
  const [addOns, setAddOns] = useState<AddOn[]>([]);
  const [showAddOnForm, setShowAddOnForm] = useState(false);
  const [newAddOnName, setNewAddOnName] = useState('');
  const [newAddOnAmount, setNewAddOnAmount] = useState('');
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const handleAddOn = () => {
    if (newAddOnName && newAddOnAmount) {
      setAddOns([
        ...addOns,
        {
          name: newAddOnName,
          paidAmount: parseFloat(newAddOnAmount),
          category: 'other'
        }
      ]);
      setNewAddOnName('');
      setNewAddOnAmount('');
      setShowAddOnForm(false);
    }
  };

  const removeAddOn = (index: number) => {
    setAddOns(addOns.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dealInput: DealInput = {
      vehicle: {
        year: parseInt(year),
        make,
        model,
        purchasePrice: parseFloat(purchasePrice),
        downPayment: parseFloat(downPayment),
        tradeInValue: parseFloat(tradeInValue),
        amountFinanced: parseFloat(amountFinanced),
        interestRate: parseFloat(interestRate),
        loanTermMonths: parseInt(loanTermMonths),
        monthlyPayment: parseFloat(monthlyPayment)
      },
      addOns,
      state,
      docFee: docFee ? parseFloat(docFee) : undefined
    };

    onSubmit(dealInput);
  };

  const Tooltip = ({ text, id }: { text: string; id: string }) => (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setActiveTooltip(activeTooltip === id ? null : id)}
        className="ml-1 text-slate-400 hover:text-blue-500 transition-colors"
      >
        <HelpCircle className="w-4 h-4" />
      </button>
      {activeTooltip === id && (
        <div className="absolute z-10 w-64 p-3 bg-slate-800 text-white text-sm rounded-lg shadow-xl -left-28 top-6">
          {text}
          <div className="absolute -top-2 left-32 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-slate-800" />
        </div>
      )}
    </div>
  );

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

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
            Enter Your Deal Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <section>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                Vehicle Information
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Year
                  </label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    min="1900"
                    max={new Date().getFullYear() + 1}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Make
                  </label>
                  <input
                    type="text"
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    placeholder="Toyota"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Model
                  </label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    placeholder="Camry"
                  />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Pricing Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center">
                    Purchase Price
                    <Tooltip
                      id="purchase-price"
                      text="The total price of the vehicle including all add-ons and fees"
                    />
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-500">$</span>
                    <input
                      type="number"
                      value={purchasePrice}
                      onChange={(e) => setPurchasePrice(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                      step="0.01"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Down Payment
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-500">$</span>
                    <input
                      type="number"
                      value={downPayment}
                      onChange={(e) => setDownPayment(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      step="0.01"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Trade-in Value
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-500">$</span>
                    <input
                      type="number"
                      value={tradeInValue}
                      onChange={(e) => setTradeInValue(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      step="0.01"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    State
                  </label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select State</option>
                    {US_STATES.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Financing Details
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Amount Financed
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-500">$</span>
                    <input
                      type="number"
                      value={amountFinanced}
                      onChange={(e) => setAmountFinanced(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                      step="0.01"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center">
                    Interest Rate (APR)
                    <Tooltip
                      id="apr"
                      text="Your annual percentage rate - this is the yearly cost of borrowing"
                    />
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={interestRate}
                      onChange={(e) => setInterestRate(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                      step="0.01"
                    />
                    <span className="absolute right-3 top-2 text-slate-500">%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Loan Term
                  </label>
                  <select
                    value={loanTermMonths}
                    onChange={(e) => setLoanTermMonths(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Term</option>
                    <option value="24">24 months</option>
                    <option value="36">36 months</option>
                    <option value="48">48 months</option>
                    <option value="60">60 months</option>
                    <option value="72">72 months</option>
                    <option value="84">84 months</option>
                    <option value="96">96 months</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Monthly Payment
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-500">$</span>
                    <input
                      type="number"
                      value={monthlyPayment}
                      onChange={(e) => setMonthlyPayment(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                      step="0.01"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Fees
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center">
                    Documentation Fee
                    <Tooltip
                      id="doc-fee"
                      text="Fee charged by dealer for paperwork. Limits vary by state - some cap at $85, others have no limit"
                    />
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-500">$</span>
                    <input
                      type="number"
                      value={docFee}
                      onChange={(e) => setDocFee(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      step="0.01"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900 flex items-center">
                  Add-ons & Products
                  <Tooltip
                    id="addons"
                    text="Extended warranties, GAP insurance, paint protection, and other products the dealer sold you"
                  />
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddOnForm(!showAddOnForm)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add Item
                </button>
              </div>

              {showAddOnForm && (
                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <div className="grid sm:grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Item Name
                      </label>
                      <select
                        value={newAddOnName}
                        onChange={(e) => setNewAddOnName(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select or type custom...</option>
                        {COMMON_ADDONS.map(addon => (
                          <option key={addon} value={addon}>{addon}</option>
                        ))}
                      </select>
                      {newAddOnName === '' && (
                        <input
                          type="text"
                          placeholder="Or enter custom item..."
                          onChange={(e) => setNewAddOnName(e.target.value)}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-2"
                        />
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Amount Paid
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2 text-slate-500">$</span>
                        <input
                          type="number"
                          value={newAddOnAmount}
                          onChange={(e) => setNewAddOnAmount(e.target.value)}
                          className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          step="0.01"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleAddOn}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors text-sm font-medium"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddOnForm(false);
                        setNewAddOnName('');
                        setNewAddOnAmount('');
                      }}
                      className="px-4 py-2 bg-slate-300 hover:bg-slate-400 text-slate-700 rounded-lg transition-colors text-sm font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {addOns.length > 0 && (
                <div className="space-y-2">
                  {addOns.map((addon, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-slate-50 rounded-lg p-3"
                    >
                      <div>
                        <span className="font-medium text-slate-900">{addon.name}</span>
                        <span className="text-slate-600 ml-3">
                          ${addon.paidAmount.toLocaleString()}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAddOn(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {addOns.length === 0 && !showAddOnForm && (
                <p className="text-slate-500 text-sm italic">
                  No add-ons added yet. Click "Add Item" to include warranties, protection plans, or other products.
                </p>
              )}
            </section>

            <div className="pt-6 border-t border-slate-200">
              <button
                type="submit"
                className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Analyze My Deal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
