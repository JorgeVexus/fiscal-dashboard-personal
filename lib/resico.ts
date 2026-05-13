export function estimateResicoIsr(monthlyIncomeMxn: number): number {
  if (monthlyIncomeMxn <= 0) return 0;
  if (monthlyIncomeMxn <= 25000) return monthlyIncomeMxn * 0.01;
  if (monthlyIncomeMxn <= 50000) return monthlyIncomeMxn * 0.011;
  if (monthlyIncomeMxn <= 83333.33) return monthlyIncomeMxn * 0.015;
  if (monthlyIncomeMxn <= 208333.33) return monthlyIncomeMxn * 0.02;
  return monthlyIncomeMxn * 0.025;
}
