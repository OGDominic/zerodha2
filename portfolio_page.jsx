import React from "react";
import { Bookmark, ClipboardList, Briefcase, Gavel, User } from "lucide-react";

type Holding = {
  symbol: string;
  qty: number;
  avg: number;
  invested: number;
  ltp: number;
  ltpChange?: string;
};

const holdings: Holding[] = [
  {
    symbol: "KAYNES",
    qty: 25,
    avg: 587,
    invested: 25 * 587,
    ltp: 7130,
    ltpChange: "-2.40%",
  },
  {
    symbol: "BAJAJHFL",
    qty: 240,
    avg: 128,
    invested: 30720,
    ltp: 113,
    ltpChange: "-1.80%",
  },
  {
    symbol: "SUZLON",
    qty: 3500,
    avg: 44,
    invested: 3500 * 44,
    ltp: 58.07,
    ltpChange: "-1.05%",
  },
];

function calcPnL(h: Holding) {
  const current = h.qty * h.ltp;
  const pnl = current - h.invested;
  const pct = (pnl / h.invested) * 100;
  return { current, pnl, pct };
}

function calcTotals() {
  const invested = holdings.reduce((sum, h) => sum + h.invested, 0);
  const current = holdings.reduce((sum, h) => sum + h.qty * h.ltp, 0);
  const pnl = current - invested;
  const pct = (pnl / invested) * 100;
  return { invested, current, pnl, pct };
}

export default function PortfolioPage() {
  const totals = calcTotals();
  const pnlSign = totals.pnl >= 0 ? "+" : "";
  const pnlColor = totals.pnl >= 0 ? "text-emerald-400" : "text-rose-400";

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Header */}
      <header className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button aria-label="back" className="p-1">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <h1 className="text-xl font-semibold">Portfolio</h1>
        </div>
        <div className="p-2">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M6 9l6-6 6 6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </header>

      {/* Tabs centered like screenshot */}
      <div className="mt-2 flex justify-center">
        <div className="flex gap-6 items-end text-slate-300">
          <div className="relative pb-1">
            <button className="text-sky-400 font-medium">Holdings</button>
            <span className="ml-1 bg-slate-700 text-slate-300 text-xs rounded-full px-2">3</span>
            <div className="h-0.5 bg-sky-500 rounded mt-1" style={{width: '40px'}} />
          </div>
          <div className="pb-1 text-slate-400">
            <button className="text-slate-400">Positions</button>
            <span className="ml-1 bg-slate-700 text-slate-300 text-xs rounded-full px-2">2</span>
          </div>
        </div>
      </div>

      {/* Totals summary card */}
      <section className="px-4 mt-4">
        <div className="bg-slate-800 rounded-2xl p-4 shadow-md">
          <div className="flex justify-between text-slate-300">
            <div>
              <div className="text-sm">Invested</div>
              <div className="text-2xl font-semibold mt-1">{totals.invested.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-sm">Current</div>
              <div className="text-2xl font-semibold mt-1">{totals.current.toLocaleString()}</div>
            </div>
          </div>

          <hr className="my-3 border-slate-700" />

          <div className="flex items-center justify-between">
            <div className="text-slate-300">P&L</div>
            <div className="flex items-center gap-3">
              <div className={`text-lg font-semibold ${pnlColor}`}>{pnlSign}{totals.pnl.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              <div className={`${pnlColor} bg-opacity-20 text-sm rounded-full px-3 py-0.5 border border-current`}>{pnlSign}{totals.pct.toFixed(2)}%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Holdings list */}
      <main className="px-4 mt-4">
        <ul className="space-y-4">
          {holdings.map((h) => {
            const { pnl, pct } = calcPnL(h);
            const pnlSign = pnl >= 0 ? "+" : "";
            const pnlColor = pnl >= 0 ? "text-emerald-400" : "text-rose-400";
            return (
              <li key={h.symbol} className="p-4 border-b border-slate-800">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-xs text-slate-400">Qty. {h.qty} • Avg. {h.avg.toFixed(2)}</div>
                    <div className="text-lg font-semibold mt-1">{h.symbol}</div>
                    <div className="text-sm text-slate-400 mt-1">Invested {h.invested.toLocaleString()}</div>
                  </div>

                  <div className="text-right">
                    <div className={`text-sm font-semibold ${pnlColor}`}>{pnlSign}{pct.toFixed(2)}%</div>
                    <div className={`text-lg font-bold ${pnlColor}`}>{pnlSign}{pnl.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                    <div className="text-sm text-slate-400 mt-1">
                      LTP {h.ltp.toFixed(2)} {h.ltpChange && <span className="text-rose-400">({h.ltpChange})</span>}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </main>

      {/* Bottom P&L bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-slate-800 py-3 px-4 border-t border-slate-700">
        <div className="flex justify-between items-center">
          <div className="text-sm text-slate-300">Day's P&L</div>
          <div className="text-rose-400 font-semibold">-3,974.04 <span className="text-slate-400">-1.55 %</span></div>
        </div>
      </footer>

      {/* Bottom navigation with proper icons */}
      <nav className="fixed bottom-16 left-0 right-0 px-4">
        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-2 flex justify-around text-slate-400">
          <div className="flex flex-col items-center text-xs">
            <Bookmark className="w-5 h-5" />
            <div>Watchlist</div>
          </div>
          <div className="flex flex-col items-center text-xs">
            <ClipboardList className="w-5 h-5" />
            <div>Orders</div>
          </div>
          <div className="flex flex-col items-center text-xs text-sky-400">
            <Briefcase className="w-5 h-5" />
            <div>Portfolio</div>
          </div>
          <div className="flex flex-col items-center text-xs">
            <Gavel className="w-5 h-5" />
            <div>Bids</div>
          </div>
          <div className="flex flex-col items-center text-xs">
            <User className="w-5 h-5" />
            <div>BNS304</div>
          </div>
        </div>
      </nav>
    </div>
  );
}
