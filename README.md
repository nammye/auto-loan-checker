# Auto Loan Checker (autoloansaver.com)

A consumer protection tool that helps car buyers understand if they were overcharged on their auto loan or purchase.

## What It Does

- Analyzes car deals for predatory markups
- Compares dealer add-ons to fair market prices
- Checks interest rates against credit tier benchmarks
- Verifies doc fees against state legal limits
- Provides educational tips for future purchases

## Features

✅ Simple manual entry form (mobile-optimized)
✅ Real-time analysis with visual dealer profit meter
✅ Detailed breakdown of every add-on and fee
✅ Letter grades (A-F) for overall deal quality
✅ Legal warnings for predatory deals
✅ State-specific regulations database
✅ Educational tooltips and consumer tips

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Hosting**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account (free tier works)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open http://localhost:5173

### Database Setup

The Supabase database includes:
- **add_on_reference_prices**: Fair market pricing for 18 common dealer add-ons
- **state_regulations**: Doc fee limits and rules by state
- **interest_rate_benchmarks**: APR ranges by credit tier
- **analysis_results**: Anonymous statistics (optional)

Migration file is located in `supabase/migrations/`

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete instructions on deploying to Vercel with your custom domain.

**Quick steps:**
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables
4. Point your GoDaddy domain to Vercel
5. Done!

## Project Structure

```
src/
├── components/
│   ├── LandingPage.tsx      # Hero section with CTAs
│   ├── ManualEntryForm.tsx  # Input form for deal details
│   ├── PhotoUpload.tsx      # Placeholder for future OCR
│   └── ResultsDisplay.tsx   # Analysis results with metrics
├── lib/
│   ├── analysisEngine.ts    # Deal analysis logic
│   └── supabase.ts          # Supabase client setup
├── types.ts                 # TypeScript interfaces
├── App.tsx                  # Main app component
└── main.tsx                 # Entry point
```

## Philosophy

This tool aims to:
- **Educate** consumers about fair pricing
- **Expose** predatory practices
- **Empower** buyers to negotiate better
- **Balance** transparency with fairness to dealers

Dealers deserve profit for their services, but excessive markups that exploit uninformed buyers should be called out.

## Privacy

- No data storage beyond anonymous statistics
- No email required to use the tool
- No tracking pixels
- Contracts are never stored
- Analysis happens in real-time

## Contributing

This is an open-source consumer protection project. Contributions welcome!

## License

Free to use and modify. If this helped you, consider supporting the project.

## Links

- **Website**: [autoloansaver.com](https://autoloansaver.com)
- **Related Project**: [DemoHunter.io](https://demohunter.io)

---

Built with care for car buyers everywhere. 🚗💙
