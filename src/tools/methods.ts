import type { ToolId } from './definitions';

export const methodology: Record<ToolId, [string, string]> = {
  'tractor-horsepower': ['The calculator adds the reserve to the implement’s minimum PTO power, then divides by the PTO-to-engine power ratio. Derive that ratio from published ratings for the same tractor configuration.', 'Start with the manufacturer’s implement requirements. Tractor size also depends on traction, transport width, lift capacity, axle loads and the terrain.'],
  'pto-compatibility': ['Enter the PTO ratings and dimensional identifiers from both manuals. Use the same notation for the shaft profile and hitch on both sides.', 'Confirm driveline fit, guarding, hitch geometry, weight, hydraulic requirements and manufacturer approval before use. This screening covers only the four fields shown.'],
  'tractor-loan': ['The formula amortizes principal over the entered number of months using APR divided by 12. At zero APR it divides principal by the term.', 'Use the same currency throughout. Add financed charges to principal if applicable. Lender quotes can vary with fees, rounding, payment timing or balloon terms.'],
  'operating-cost': ['Fuel per hour equals hourly consumption multiplied by unit price. The calculator adds maintenance per hour and spreads annual fixed costs over annual use.', 'Use a measured fuel rate for your work where possible. Include depreciation, insurance and finance costs in fixed costs if they are part of your estimate.'],
  'service-lookup': ['Select the exact model, market and configuration. The lookup displays the values recorded for that configuration.', 'Use the operator manual for the serial number and task before servicing. Fuel tank capacity is distinct from a service fill quantity.'],
};
