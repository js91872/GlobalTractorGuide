export const guides = {
  'find-the-operator-manual': {
    title: 'Find the right tractor operator manual',
    description: 'Use the model code, local market and product identification number to identify the manual that applies to your tractor.',
    sections: [
      ['Record the full identification', 'Read the model identifier and product identification number from the tractor plate. Keep the suffix and separators, and record the transmission and cab type. Save a clear photo for a dealer enquiry. A hood decal is useful for searching but may name an entire family of variants.'],
      ['Check the market and wording', 'Start with the maker’s resources for the market where the machine was sold. Search older model listings where available. Manuals may be grouped by transmission, serial breakpoint or production configuration. Compare the applicability statement on the cover with the plate before relying on a capacity or interval.'],
      ['Keep the documents that match your equipment', 'Store the operator manual reference alongside separate manuals for the loader, mower or other implements. Record the document number, revision and source URL. For used tractors with uncertain history, send the plate details to the manufacturer or its dealer and ask which editions apply.'],
    ],
    source: 'https://agriculture.newholland.com/en-us/nar/services-and-solutions/compact-tractor-resources',
  },
  'read-a-service-schedule': {
    title: 'Read and record tractor service intervals',
    description: 'Build a service log that preserves the meaning of hour-based, calendar-based and first-service entries.',
    sections: [
      ['Read the task and interval together', 'Find the periodic maintenance schedule in the applicable operator manual. Capture the task, hour interval, calendar interval and any notes in the same record. A schedule may list inspection and replacement on different rows. Keep their due dates together with the corresponding action.'],
      ['Separate first service from recurring work', 'A first-service entry applies once and may appear beside a different recurring interval. For each task, log the hour meter and date when it was actually completed. Where the manual specifies whichever comes first, track both deadlines. Check for separate rules under heavy use or other operating conditions.'],
      ['Handle missing service history', 'For a used tractor, ask for dated invoices and meter readings. Record unexplained tasks as unknown so the service history can be reconciled with the owner or service provider. Keep the applicable publication reference in the log where it can be checked before the next service.'],
    ],
    source: 'https://agriculture.newholland.com/en-us/nar/services-and-solutions/compact-tractor-resources',
  },
  'understand-fluid-capacities': {
    title: 'Understand tractor fluid capacity figures',
    description: 'Identify the system, fill condition and fluid specification before using a capacity figure.',
    sections: [
      ['Identify what the figure measures', 'Figure labels can refer to a fuel tank, engine sump, cooling system, hydraulic reservoir or a shared transmission and hydraulic system. A separate reserve tank can have its own figure. Record the component and any conditions alongside the quantity.'],
      ['Read the table notes', 'Service refill, dry fill, and capacities with or without a filter describe different conditions. A brochure often lists tank size for buying decisions. Use the applicable operator manual for service quantity, fluid grade, level checks and procedure.'],
      ['Keep units explicit', 'If a manual gives litres and gallons, preserve the figures as printed. US and Imperial gallons differ. Record the fluid specification separately from the size of the container and keep the machine’s transmission and serial details in the service record.'],
    ],
    source: 'https://www.kubotausa.com/equipment-series/bx-series',
  },
  'identify-tractor-filters': {
    title: 'Identify tractor filters by model and serial number',
    description: 'Use model applicability and official parts references to confirm a filter before ordering.',
    sections: [
      ['Identify the system', 'Record whether you are looking for engine oil, fuel, air or transmission filtration. Some assemblies use separate primary and safety elements or a water separator in addition to a fuel filter. Keep the location and function beside each part reference.'],
      ['Check the serial applicability', 'Match the full model and serial number to the maker’s parts lookup or dealer record. Compare the parts diagram with the installed assembly. A filter number observed on a used tractor is one clue and may reflect an earlier substitution.'],
      ['Record replacements in context', 'Capture the part number, any official supersession, and the catalogue or dealer reference. Ask the parts supplier to confirm ambiguous entries, especially where a filter head or engine has been replaced. Keep invoices and service meter readings with the reference.'],
    ],
    source: 'https://agriculture.newholland.com/en-us/nar/services-and-solutions/compact-tractor-resources',
  },
  'document-implement-fit': {
    title: 'Document tractor and implement fit before buying',
    description: 'Make an equipment fit checklist from the specifications and manuals for both machines.',
    sections: [
      ['Write down both configurations', 'Record the tractor model, transmission, hitch and PTO configuration, plus the implement model and any optional driveline. Check the selected machine’s PTO rating against the implement requirement and identify the required shaft profile and speed.'],
      ['Compare figures with their measurement points', 'For a mounted implement, obtain the loaded weight, centre of gravity and hitch dimensions. On the tractor, look for the hitch rating and where it was measured. A rating at the lift points and one at a specified distance behind them describe different conditions.'],
      ['Resolve the remaining fit questions', 'Ask the dealer to confirm driveline dimensions, clearances, guarding, traction, ballast and axle loads using both manuals. Check hydraulic flow, connectors, return line and remotes against equipment requirements. Document the approved configuration for future replacement or resale.'],
    ],
    source: 'https://agriculture.newholland.com/en-us/nar/services-and-solutions/compact-tractor-resources',
  },
} satisfies Record<string, { title: string; description: string; sections: [string, string][]; source: string }>;
