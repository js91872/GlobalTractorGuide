function validate(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new RangeError('Enter finite values of zero or greater.');
  }
}

export function loan(principal: number, apr: number, months: number) {
  validate(principal, apr, months);
  if (!Number.isInteger(months) || months < 1 || months > 600 || apr > 100) {
    throw new RangeError('Use a term of 1 to 600 months and an APR of 0 to 100%.');
  }
  const rate = apr / 1200;
  const payment = rate
    ? (principal * rate) / -Math.expm1(-months * Math.log1p(rate))
    : principal / months;
  const total = payment * months;
  validate(payment, total);
  return { payment, total, interest: Math.max(0, total - principal) };
}

export function operatingCost(
  fuelPerHour: number,
  pricePerUnit: number,
  annualHours: number,
  annualFixedCost: number,
  maintenancePerHour: number,
) {
  validate(fuelPerHour, pricePerUnit, annualHours, annualFixedCost, maintenancePerHour);
  if (annualHours === 0) throw new RangeError('Annual working hours must be greater than zero.');
  const fuel = fuelPerHour * pricePerUnit;
  const hourly = fuel + annualFixedCost / annualHours + maintenancePerHour;
  const annual = hourly * annualHours;
  validate(fuel, hourly, annual);
  return { fuel, hourly, annual };
}

export function requiredEnginePower(implementPtoHp: number, reservePercent: number, ptoPercent: number) {
  validate(implementPtoHp, reservePercent, ptoPercent);
  if (implementPtoHp === 0 || ptoPercent === 0 || ptoPercent > 100 || reservePercent > 100) {
    throw new RangeError('Enter positive implement horsepower, 1–100% PTO efficiency and up to 100% reserve.');
  }
  const pto = implementPtoHp * (1 + reservePercent / 100);
  const engine = pto / (ptoPercent / 100);
  validate(pto, engine);
  return { pto, engine };
}

export interface PtoConnection {
  power: number;
  rpm: number;
  hitch: string;
  shaft: string;
}

export function matchPto(tractor: PtoConnection, implement: PtoConnection) {
  validate(tractor.power, tractor.rpm, implement.power, implement.rpm);
  for (const value of [tractor, implement]) {
    if (!value.power || !value.rpm || !value.hitch.trim() || !value.shaft.trim()) {
      throw new RangeError('Enter horsepower, PTO speed, hitch and shaft for both machines.');
    }
  }
  return {
    power: tractor.power >= implement.power,
    speed: tractor.rpm === implement.rpm,
    hitch: tractor.hitch.trim().toLowerCase() === implement.hitch.trim().toLowerCase(),
    shaft: tractor.shaft.trim().toLowerCase() === implement.shaft.trim().toLowerCase(),
  };
}
