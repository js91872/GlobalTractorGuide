import type { ToolId } from './definitions';

export const methodology: Record<ToolId, [string, string]> = {
  'tractor-horsepower': ['The calculator adds the reserve to the implement’s minimum PTO power, then divides by the PTO-to-engine power ratio. Derive that ratio from published ratings for the same tractor configuration.', 'Start with the manufacturer’s implement requirements. Tractor size also depends on traction, transport width, lift capacity, axle loads and the terrain.'],
  'pto-compatibility': ['Enter the PTO ratings and dimensional identifiers from both manuals. Use the same notation for the shaft profile and hitch on both sides.', 'Confirm driveline fit, guarding, hitch geometry, weight, hydraulic requirements and manufacturer approval before use. This screening covers only the four fields shown.'],
  'tractor-loan': ['The formula amortizes principal over the entered number of months using APR divided by 12. At zero APR it divides principal by the term.', 'Use the same currency throughout. Enter any fee financed with the loan in the optional fee field and exclude that fee from the financed amount. Compare the difference in total repayment alongside the monthly payments. Lender quotes can vary with fees, rounding, payment timing or balloon terms.'],
  'operating-cost': ['Fuel per hour equals hourly consumption multiplied by unit price. The calculator adds maintenance per hour and spreads annual fixed costs over annual use.', 'Use a measured fuel rate for your work where possible. Include depreciation, insurance and finance costs in fixed costs if they are part of your estimate.'],
  'tractor-recall-lookup': ['Select a model to see notices in this curated U.S. pilot. Coverage was reviewed on December 4, 2026.', 'Confirm recall eligibility and repair history with the manufacturer or an authorized dealer. This lookup cannot verify repair completion or provide a complete history of recalls and service campaigns.'],
  'service-lookup': ['Choose a documented configuration or use a supported Deere PIN to select the applicable service guide. A guide match does not establish the tractor’s manufacture date.', 'Use the operator manual for the serial number and task before servicing. Fuel tank capacity is distinct from a service fill quantity.'],
};

export const toolExamples: Partial<Record<ToolId, { example: string; href: string; label: string }>> = {
  'tractor-horsepower': {
    example: 'An implement requires 20 PTO hp. With a 20% reserve, the target is 24 PTO hp. If the same tractor configuration is rated to deliver 80% of engine power at the PTO, that implies 30 engine hp. Compare actual PTO ratings when choosing between configurations.',
    href: '/guides/document-implement-fit',
    label: 'Check the rest of the implement requirements',
  },
  'pto-compatibility': {
    example: 'If an implement needs 20 PTO hp at 540 rpm and the tractor delivers 24 PTO hp at 540 rpm, power and speed pass the screen. A different shaft profile or hitch category can still prevent a fit. Use the exact identifiers from both equipment manuals.',
    href: '/guides/document-implement-fit',
    label: 'Read the complete implement fit checklist',
  },
  'tractor-loan': {
    example: 'A financed balance of 12,000 at 0% over 36 months gives a monthly payment of about 333.33. Enter the amount actually financed after any down payment and including financed charges. Use the lender’s disclosed terms when comparing quotes.',
    href: '/tools/operating-cost',
    label: 'Estimate operating costs separately',
  },
  'operating-cost': {
    example: 'At 4 litres per hour and 1.50 per litre, fuel costs 6.00 per operating hour. Annual fixed costs of 1,000 spread over 200 hours add 5.00 per hour. If hourly maintenance costs 2.00, the total is 13.00 per hour. Keep fuel volume and price in matching units.',
    href: '/tools/tractor-loan',
    label: 'Estimate monthly loan payments',
  },
  'service-lookup': {
    example: 'Select the exact variant before recording a value. If the table shows a fuel tank capacity but no verified engine oil interval, leave that interval blank in your service log and check the operator manual for that tractor’s serial number.',
    href: '/guides/read-a-service-schedule',
    label: 'Read and record the service schedule',
  },
};
