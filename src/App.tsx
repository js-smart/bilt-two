import { useState } from 'react';

export default function App() {
  const [housing, setHousing] = useState(2000);
  const [monthlySpend, setMonthlySpend] = useState(3000);
  const [cashBackRate, setCashBackRate] = useState(0.04); // 4%
  const [feeRate, setFeeRate] = useState(0.03); // 3%

  const fee = housing * feeRate;
  const biltCashEarned = monthlySpend * cashBackRate;
  const housingCovered = biltCashEarned / feeRate;
  const feeAvoided = Math.min(fee, biltCashEarned);
  const extraCash = Math.max(0, biltCashEarned - fee);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Bilt Fee Avoidance Calculator
        </h1>

        <p className="text-slate-600 text-sm">
          See if your monthly spend fully offsets rent or mortgage fees — and
          whether you earn extra cash.
        </p>

        {/* Inputs */}
        <div className="grid grid-cols-1 gap-4">
          <Input
            label="Monthly Rent / Mortgage"
            value={housing}
            onChange={setHousing}
            prefix="$"
          />

          <Input
            label="Monthly Purchases on Bilt"
            value={monthlySpend}
            onChange={setMonthlySpend}
            prefix="$"
          />

          <Input
            label="Bilt Cash Earn Rate"
            value={cashBackRate}
            onChange={setCashBackRate}
            suffix="%"
            step={0.01}
            helper="0.04 = 4%"
          />

          <Input
            label="Housing Payment Fee Rate"
            value={feeRate}
            onChange={setFeeRate}
            suffix="%"
            step={0.01}
            helper="Typical: 0.03 = 3%"
          />
        </div>

        {/* Results */}
        <div className="pt-4 space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <Stat label="Processing Fee" value={`$${fee.toFixed(2)}`} />
            <Stat
              label="Bilt Cash Earned"
              value={`$${biltCashEarned.toFixed(2)}`}
            />
          </div>

          <Stat
            label={
              biltCashEarned >= fee
                ? 'Net Bilt Profit'
                : 'Net Out-of-Pocket Cost'
            }
            value={`$${Math.abs(biltCashEarned - fee).toFixed(2)}`}
            highlight={biltCashEarned >= fee ? 'green' : 'red'}
            span
          />
        </div>

        {/* Interpretation */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700">
          <p className="font-semibold mb-2">How to read this:</p>
          <ul className="list-disc ml-5 space-y-1">
            <li>
              If <strong>Fee Avoided</strong> equals the processing fee →
              housing is paid at zero cost.
            </li>
            <li>
              <strong>Extra Bilt Cash</strong> means profit you can reuse for
              travel or future rent.
            </li>
            <li>If fees remain, increase monthly spend or earn rate.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

type InputProps = {
  label: string;
  value: number;
  onChange: React.Dispatch<React.SetStateAction<number>>;
  prefix?: string;
  suffix?: string;
  step?: number;
  helper?: string;
};

function Input({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
  helper,
}: InputProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
            {prefix}
          </span>
        )}
        <input
          type="number"
          step={step}
          value={value}
          onChange={(e) => onChange(+e.target.value)}
          className={`w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            prefix ? 'pl-8' : ''
          } ${suffix ? 'pr-10' : ''}`}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
            {suffix}
          </span>
        )}
      </div>
      {helper && <p className="text-xs text-slate-500">{helper}</p>}
    </div>
  );
}

type StatProps = {
  label: string;
  value: string;
  highlight?: 'green' | 'blue' | 'red' | 'muted';
  span?: boolean;
};

function Stat({ label, value, highlight, span }: StatProps) {
  const colorMap: Record<NonNullable<StatProps['highlight']>, string> = {
    green: 'text-emerald-600',
    blue: 'text-indigo-600',
    red: 'text-rose-600',
    muted: 'text-slate-500',
  };

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${
        span ? 'col-span-2' : ''
      }`}
    >
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p
        className={`mt-1 text-xl font-semibold ${
          highlight ? colorMap[highlight] : 'text-slate-900'
        }`}
      >
        {value}
      </p>
    </div>
  );
}
