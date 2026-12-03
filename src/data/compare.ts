import { researchModels } from './catalogue.ts';

export const comparisons = [
  ['kubota-bx1880', 'kubota-bx2380', 'The BX1880 lists a narrower body and lower PTO output. The BX2380 is worth checking when your chosen mower needs more shaft power. Compare transport width with the actual tyres fitted.'],
  ['kubota-bx2380', 'kubota-bx2680', 'The US brochure lists the same wheelbase and hitch lift rating for both. The BX2680 offers higher listed PTO power. Use the model-year source that applies before using an older BX2680 power figure.'],
  ['kubota-bx2380', 'kubota-bx23s', 'The brochure lists matching engine and PTO ratings. The BX23S is the backhoe package, and the brochure lists its three-point hitch as optional. Check whether the used tractor includes the hitch parts you need.'],
  ['kubota-bx1880', 'kubota-bx2680', 'These sit at opposite ends of the BX brochure’s power range. Prioritize door and trailer clearances if storage is tight, and check implement minimum PTO power if mowing or tilling is the primary task.'],
  ['massey-ferguson-gc1723e', 'massey-ferguson-gc1725m', 'The larger engine rating corresponds to a much smaller change in published PTO horsepower. If the main task is rear-PTO work, compare attachment requirements against the PTO row first.'],
  ['case-ih-farmall-35c', 'case-ih-farmall-40c', 'The comparison uses hydrostatic variants where available. The brochure gives different PTO ratings for mechanical shuttle versions. Check the transmission and cab package included in your quote.'],
  ['john-deere-1025r', 'kubota-bx2380', 'The listed PTO horsepower is close, while the mid-PTO speeds differ. If you plan to move a mid-mount mower between tractors, check the manufacturer’s complete mounting and driveline requirements.'],
  ['john-deere-1025r', 'massey-ferguson-gc1725m', 'These two-range hydrostatic tractors have close published PTO figures. Compare the loader and mower packages as supplied, including mounting hardware and the clearance needed in your shed.'],
  ['kioti-cs2220', 'kubota-bx2380', 'The published mid-PTO speeds differ. If you are keeping an existing mid-mount attachment, identify it by its full model code and ask whether the mounting and driveline package matches.'],
  ['mahindra-emax-20s', 'kubota-bx1880', 'Both sources list hitch lift measured 24 inches behind the link ends. Compare those values for a mounted implement, then confirm its centre of gravity, ballast requirements and exact hitch geometry.'],
].map(([left, right, note]) => {
  const first = researchModels.find((model) => model.slug === left)!;
  const second = researchModels.find((model) => model.slug === right)!;
  return { first, second, note, slug: left + '-vs-' + right };
});
