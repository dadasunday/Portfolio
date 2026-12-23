// The live case in Meridian House: "Sales are up, so why is margin hardly moving?"
//
// Figures are from the Meridian rebuild (made-up data, US dollars): travel that started in
// January to June of each year, cancelled bookings left out, as [sales, gross margin].
// Totals and percentages are worked out here, never typed.

const YEARS = ["2025", "2026"];

const byMonth = [
  { name: "Jan", 2025: [1094939, 315232], 2026: [1242097, 321108] },
  { name: "Feb", 2025: [1047660, 290203], 2026: [1216692, 305526] },
  { name: "Mar", 2025: [1437915, 403486], 2026: [1414175, 364232] },
  { name: "Apr", 2025: [1161794, 315249], 2026: [1617096, 395927] },
  { name: "May", 2025: [1502841, 431116], 2026: [1588027, 410771] },
  { name: "Jun", 2025: [1084034, 294483], 2026: [1358078, 351746] },
];

const byRegion = [
  { name: "Africa & Middle East", 2025: [551766, 157324], 2026: [834623, 206094] },
  { name: "Asia Pacific", 2025: [1583221, 442986], 2026: [2218473, 568256] },
  { name: "Europe", 2025: [1969941, 544226], 2026: [1898110, 485497] },
  { name: "Latin America", 2025: [690108, 194949], 2026: [821235, 208072] },
  { name: "North America", 2025: [2014534, 562343], 2026: [2252263, 577201] },
  { name: "Oceania", 2025: [519615, 147944], 2026: [411462, 104192] },
];

const byLine = [
  { name: "Tours", 2025: [7329185, 2049773], 2026: [8436167, 2149312] },
  { name: "Villas", 2025: [3701579, 941770], 2026: [4868634, 1246672] },
  { name: "Expeditions", 2025: [1743393, 403923], 2026: [2659238, 597801] },
  { name: "Cruise", 2025: [2271611, 370142], 2026: [2662312, 455090] },
  { name: "Yachts", 2025: [4804505, 712350], 2026: [4717744, 704298] },
  { name: "Private Jet", 2025: [4513231, 516198], 2026: [4422103, 503971] },
  { name: "Corporate", 2025: [567227, 62607], 2026: [629906, 68287] },
  { name: "Air", 2025: [715079, 50425], 2026: [497226, 36094] },
];

const rate = ([sales, margin]) => margin / sales;
const withRates = (rows) => rows.map((row) => ({ name: row.name, sales: row[2026][0], before: rate(row[2025]), now: rate(row[2026]) }));
const tours = byLine[0];
const [salesBefore, marginBefore] = tours[2025];
const [salesNow, marginNow] = tours[2026];
const costBefore = salesBefore - marginBefore;
const costNow = salesNow - marginNow;

export const liveCase = {
  years: YEARS,
  bookings: { before: 473, now: 522 },
  sales: { before: salesBefore, now: salesNow, growth: salesNow / salesBefore - 1 },
  margin: { before: marginBefore, now: marginNow, growth: marginNow / marginBefore - 1 },
  cost: { before: costBefore, now: costNow, growth: costNow / costBefore - 1 },
  rate: { before: rate(tours[2025]), now: rate(tours[2026]) },
  // What the same sales would have earned at last year's margin rate, less what they did earn.
  missing: salesNow * rate(tours[2025]) - marginNow,
  views: [
    { id: "line", label: "By business line", rows: withRates(byLine), note: "Tours is the biggest line, and its margin rate fell the most." },
    { id: "region", label: "Tours by region", rows: withRates(byRegion), note: "Every region fell, so this is not one weak market." },
    { id: "month", label: "Tours by month", rows: withRates(byMonth), note: "Every month was below the year before, so it is not a one-off." },
  ],
};

// Raise prices by `price` and lose `lost` of the bookings. Costs per trip stay the same,
// and the bookings lost are average ones.
export function tryPrice(price, lost) {
  const sales = salesNow * (1 + price) * (1 - lost);
  const margin = sales - costNow * (1 - lost);
  return { sales, margin, rate: margin / sales, change: margin - marginNow };
}

// The share of bookings that can be lost before the price rise stops paying for itself.
export function breakEven(price) {
  return 1 - marginNow / (marginNow + salesNow * price);
}
