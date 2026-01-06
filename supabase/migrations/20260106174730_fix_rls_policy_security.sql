/*
  # Fix RLS Policy Security Issues

  ## Changes Made
  
  1. **Drop Insecure RLS Policy**
     - Removes the policy "Anyone can insert anonymous analysis results" which had `WITH CHECK (true)`
     - This policy allowed completely unrestricted inserts, bypassing RLS security
  
  2. **Create Secure RLS Policy**
     - New policy validates data being inserted with reasonable constraints:
       - `vehicle_year` must be between 1900 and current year + 2
       - `vehicle_make` and `vehicle_model` must not be empty if provided
       - `total_markup_percent` must be between -100 and 1000 if provided
       - `overall_grade` must be one of: 'excellent', 'good', 'fair', 'poor', 'predatory'
       - `flagged_items_count` must be between 0 and 100 if provided
     - These constraints prevent malicious data injection while allowing legitimate anonymous analytics
  
  ## Security Improvements
  - Prevents insertion of invalid or malicious data
  - Maintains anonymous analytics capability for legitimate use
  - Adds data validation at the database level
  - Follows principle of least privilege - only valid data can be inserted
*/

-- Drop the insecure policy that allows unrestricted access
DROP POLICY IF EXISTS "Anyone can insert anonymous analysis results" ON analysis_results;

-- Create a new secure policy with proper data validation
CREATE POLICY "Anonymous users can insert validated analysis results"
  ON analysis_results
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    -- Validate vehicle year is reasonable (1900 to current year + 2)
    (vehicle_year IS NULL OR (vehicle_year >= 1900 AND vehicle_year <= EXTRACT(YEAR FROM CURRENT_DATE) + 2))
    AND
    -- Validate vehicle make is not empty if provided
    (vehicle_make IS NULL OR LENGTH(TRIM(vehicle_make)) > 0)
    AND
    -- Validate vehicle model is not empty if provided
    (vehicle_model IS NULL OR LENGTH(TRIM(vehicle_model)) > 0)
    AND
    -- Validate total_markup_percent is reasonable (-100% to 1000%)
    (total_markup_percent IS NULL OR (total_markup_percent >= -100 AND total_markup_percent <= 1000))
    AND
    -- Validate overall_grade is one of the expected values
    (overall_grade IS NULL OR overall_grade IN ('excellent', 'good', 'fair', 'poor', 'predatory'))
    AND
    -- Validate flagged_items_count is reasonable (0 to 100)
    (flagged_items_count IS NULL OR (flagged_items_count >= 0 AND flagged_items_count <= 100))
  );
