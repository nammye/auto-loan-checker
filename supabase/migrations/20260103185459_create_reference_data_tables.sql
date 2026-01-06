/*
  # Auto Loan Checker Reference Data Schema

  ## Overview
  Creates tables to store market reference data for analyzing auto loan deals:
  fair pricing benchmarks, state regulations, and educational content.

  ## New Tables
  
  ### `add_on_reference_prices`
  Stores typical market costs for common dealer add-ons
  - `id` (uuid, primary key)
  - `add_on_name` (text) - Name of the add-on (e.g., "Extended Warranty")
  - `category` (text) - Category (e.g., "warranty", "protection", "service")
  - `typical_low` (numeric) - Low end of fair market range
  - `typical_high` (numeric) - High end of fair market range
  - `predatory_threshold` (numeric) - Price above which it's considered predatory
  - `description` (text) - What this add-on is
  - `consumer_tip` (text) - Educational tip for consumers
  - `created_at` (timestamptz)

  ### `state_regulations`
  State-specific rules and fee limits
  - `id` (uuid, primary key)
  - `state_code` (text) - Two-letter state code
  - `state_name` (text) - Full state name
  - `max_doc_fee` (numeric) - Maximum allowable doc fee (NULL if unlimited)
  - `allows_advertising_fee` (boolean) - Whether advertising fees are legal
  - `notes` (text) - Additional regulatory notes
  - `created_at` (timestamptz)

  ### `interest_rate_benchmarks`
  Current market interest rate ranges by credit tier
  - `id` (uuid, primary key)
  - `credit_tier` (text) - Credit rating category
  - `min_score` (int) - Minimum credit score for tier
  - `max_score` (int) - Maximum credit score for tier
  - `typical_apr_low` (numeric) - Low end of typical APR range
  - `typical_apr_high` (numeric) - High end of typical APR range
  - `predatory_threshold` (numeric) - APR above which it's predatory
  - `updated_at` (timestamptz)

  ### `analysis_results`
  Optional table to store anonymized analysis data for improvement
  - `id` (uuid, primary key)
  - `vehicle_year` (int)
  - `vehicle_make` (text)
  - `vehicle_model` (text)
  - `total_markup_percent` (numeric)
  - `overall_grade` (text)
  - `flagged_items_count` (int)
  - `created_at` (timestamptz)
  Note: NO personal data or contract details stored

  ## Security
  - Enable RLS on all tables
  - Public read access for reference tables (needed for anonymous users)
  - No write access from client (admin only via backend)
  - analysis_results has anonymous insert for statistics only
*/

-- Create add_on_reference_prices table
CREATE TABLE IF NOT EXISTS add_on_reference_prices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  add_on_name text NOT NULL,
  category text NOT NULL,
  typical_low numeric NOT NULL,
  typical_high numeric NOT NULL,
  predatory_threshold numeric NOT NULL,
  description text NOT NULL,
  consumer_tip text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create state_regulations table
CREATE TABLE IF NOT EXISTS state_regulations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state_code text UNIQUE NOT NULL,
  state_name text NOT NULL,
  max_doc_fee numeric,
  allows_advertising_fee boolean DEFAULT false,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Create interest_rate_benchmarks table
CREATE TABLE IF NOT EXISTS interest_rate_benchmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  credit_tier text NOT NULL,
  min_score int NOT NULL,
  max_score int NOT NULL,
  typical_apr_low numeric NOT NULL,
  typical_apr_high numeric NOT NULL,
  predatory_threshold numeric NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- Create analysis_results table (anonymized statistics only)
CREATE TABLE IF NOT EXISTS analysis_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_year int,
  vehicle_make text,
  vehicle_model text,
  total_markup_percent numeric,
  overall_grade text,
  flagged_items_count int,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE add_on_reference_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE state_regulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE interest_rate_benchmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_results ENABLE ROW LEVEL SECURITY;

-- Public read policies for reference data (needed for anonymous users)
CREATE POLICY "Anyone can read add-on prices"
  ON add_on_reference_prices
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read state regulations"
  ON state_regulations
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read interest rate benchmarks"
  ON interest_rate_benchmarks
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow anonymous statistics submission (no personal data)
CREATE POLICY "Anyone can insert anonymous analysis results"
  ON analysis_results
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "No one can read analysis results via client"
  ON analysis_results
  FOR SELECT
  TO anon, authenticated
  USING (false);

-- Insert sample reference data for add-ons
INSERT INTO add_on_reference_prices (add_on_name, category, typical_low, typical_high, predatory_threshold, description, consumer_tip) VALUES
  ('Extended Warranty', 'warranty', 800, 1500, 2500, 'Extended vehicle service contract covering repairs after factory warranty expires', 'Shop third-party warranty providers - they often cost 40-60% less than dealer warranties with similar coverage'),
  ('GAP Insurance', 'insurance', 200, 400, 800, 'Covers difference between car value and loan amount if totaled', 'Ask your auto insurance company or credit union first - dealer GAP is usually 2-3x more expensive'),
  ('Paint Protection', 'protection', 200, 400, 800, 'Protective film or coating for vehicle paint', 'Quality ceramic coating from detailer costs $300-500. Dealer markup can be 200%+'),
  ('Fabric Protection', 'protection', 150, 300, 600, 'Scotchgard-type treatment for upholstery', 'DIY fabric protector costs $15-30 and takes 20 minutes to apply yourself'),
  ('VIN Etching', 'security', 15, 50, 200, 'Etching VIN number on windows as theft deterrent', 'DIY kits cost $15-30. Dealer charges $200-400 for 10 minutes of work'),
  ('Nitrogen Tire Fill', 'service', 0, 20, 100, 'Filling tires with nitrogen instead of regular air', 'Regular air is 78% nitrogen already. This provides minimal benefit for most drivers'),
  ('Wheel Locks', 'security', 30, 60, 150, 'Locking lug nuts to prevent wheel theft', 'Aftermarket wheel locks cost $30-60 online. Marginal theft deterrent value'),
  ('Window Tinting', 'appearance', 200, 400, 800, 'Tinted film applied to windows', 'Independent tint shops typically charge $200-400 for quality work'),
  ('Floor Mats', 'accessories', 50, 150, 300, 'All-weather or carpet floor mats', 'Aftermarket mats (WeatherTech, Husky) cost $50-150 direct from manufacturer'),
  ('Maintenance Package', 'service', 0, 500, 1500, 'Prepaid oil changes and basic maintenance', 'Calculate expected maintenance costs - often costs MORE than paying as you go'),
  ('Tire & Wheel Protection', 'protection', 300, 600, 1200, 'Coverage for tire/wheel damage from road hazards', 'Check if your auto insurance already covers this. Often has many exclusions'),
  ('Key Replacement Insurance', 'insurance', 100, 200, 500, 'Coverage for lost or stolen key fobs', 'Modern key fobs are expensive, but this is often overpriced. Check your auto/home insurance first'),
  ('Security System', 'security', 200, 500, 1200, 'Aftermarket alarm or GPS tracking system', 'Factory security is usually adequate. Aftermarket systems available cheaper elsewhere'),
  ('Dent & Ding Protection', 'protection', 300, 600, 1200, 'Coverage for minor dent and ding repairs', 'Paintless dent repair costs $75-150 per dent. Do the math on how many dents justify the cost'),
  ('Doc Fee', 'fee', 0, 200, 500, 'Documentation fee for processing paperwork', 'Legal limits vary by state. Some states cap at $75-200, others have no limit'),
  ('Electronic Filing Fee', 'fee', 0, 50, 150, 'Fee for electronic filing of documents', 'Often just a way to pad the doc fee. Many states prohibit separate electronic filing fees'),
  ('Advertising Fee', 'fee', 0, 100, 500, 'Fee to cover dealer advertising costs', 'Not legal in all states. You should not pay for dealer advertising'),
  ('Dealer Prep Fee', 'fee', 0, 200, 800, 'Fee for cleaning and preparing vehicle for delivery', 'Usually already built into MSRP. Separate prep fee is often double-dipping');

-- Insert sample state regulations
INSERT INTO state_regulations (state_code, state_name, max_doc_fee, allows_advertising_fee, notes) VALUES
  ('CA', 'California', 85, false, 'Doc fee capped at $85. Advertising fees not permitted'),
  ('FL', 'Florida', NULL, true, 'No doc fee cap. One of the highest average doc fees in US'),
  ('TX', 'Texas', NULL, false, 'No doc fee cap, but must be disclosed on buyers guide'),
  ('NY', 'New York', 175, false, 'Doc fee capped at $175'),
  ('OH', 'Ohio', 250, false, 'Doc fee capped at $250'),
  ('NC', 'North Carolina', 699, true, 'Doc fee capped at $699 as of 2023'),
  ('MI', 'Michigan', NULL, false, 'No doc fee cap, but must be same for all customers'),
  ('VA', 'Virginia', NULL, false, 'No doc fee cap, average around $700-800'),
  ('GA', 'Georgia', NULL, true, 'No doc fee cap, one of highest in nation'),
  ('PA', 'Pennsylvania', NULL, false, 'No doc fee cap');

-- Insert interest rate benchmarks
INSERT INTO interest_rate_benchmarks (credit_tier, min_score, max_score, typical_apr_low, typical_apr_high, predatory_threshold) VALUES
  ('Excellent', 720, 850, 4.5, 6.5, 12.0),
  ('Good', 680, 719, 6.0, 9.0, 14.0),
  ('Fair', 640, 679, 8.5, 12.0, 16.0),
  ('Poor', 580, 639, 11.0, 16.0, 20.0),
  ('Bad', 300, 579, 14.0, 20.0, 25.0);
