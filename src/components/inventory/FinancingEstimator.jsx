import { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';

/** Extract numeric crore value from price string like "PKR 16.50 Cr" */
function parsePriceCrore(priceStr) {
  const match = priceStr.match(/([\d.]+)\s*Cr/);
  return match ? parseFloat(match[1]) : 0;
}

/** Format PKR with commas */
function formatPKR(amount) {
  return new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(amount);
}

export default function FinancingEstimator({ price }) {
  const [open,        setOpen]        = useState(false);
  const [downPct,     setDownPct]     = useState(40);   // 30–70 %
  const [tenureYears, setTenureYears] = useState(3);    // 1–5

  const totalPKR = parsePriceCrore(price) * 1_00_00_000; // crore → PKR

  const { downPayment, loanAmount, monthly } = useMemo(() => {
    const down   = totalPKR * (downPct / 100);
    const loan   = totalPKR - down;
    // Simple flat-rate estimate @ ~22% annual (indicative leasing rate Pakistan)
    const rate   = 0.22 / 12;
    const months = tenureYears * 12;
    const emi    = rate === 0
      ? loan / months
      : (loan * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    return { downPayment: down, loanAmount: loan, monthly: emi };
  }, [totalPKR, downPct, tenureYears]);

  return (
    <div
      style={{
        border: '1px solid rgba(255,255,255,0.08)',
        marginTop: '4px',
      }}
    >
      {/* ── Collapsible Header ───────────────────────────────── */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 18px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: '#F2F4F8',
        }}
      >
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.20em',
            textTransform: 'uppercase',
          }}
        >
          Financing Estimator
        </span>
        <ChevronDown
          size={14}
          strokeWidth={1.5}
          color="#8E95A5"
          style={{
            transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            flexShrink: 0,
          }}
        />
      </button>

      {/* ── Collapsible Body ─────────────────────────────────── */}
      <div
        style={{
          maxHeight: open ? '420px' : '0',
          overflow: 'hidden',
          transition: 'max-height 500ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div style={{ padding: '0 18px 20px' }}>

          {/* Disclaimer */}
          <p
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '9px',
              color: '#8E95A5',
              letterSpacing: '0.08em',
              marginBottom: '18px',
              lineHeight: 1.6,
              borderLeft: '2px solid rgba(0,85,255,0.4)',
              paddingLeft: '10px',
            }}
          >
            Indicative estimate only. Rate: ~22% p.a. flat.<br />
            Confirm final terms with our finance concierge.
          </p>

          {/* Down Payment Slider */}
          <SliderField
            label="Down Payment"
            value={downPct}
            min={30} max={70} step={5}
            format={v => `${v}%`}
            onChange={setDownPct}
            accent="#0055FF"
          />

          {/* Tenure Slider */}
          <SliderField
            label="Tenure"
            value={tenureYears}
            min={1} max={5} step={1}
            format={v => `${v} ${v === 1 ? 'Year' : 'Years'}`}
            onChange={setTenureYears}
            accent="#0055FF"
          />

          {/* Results */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginTop: '20px',
            }}
          >
            {[
              { label: 'DOWN PAYMENT', value: `PKR ${formatPKR(downPayment)}` },
              { label: 'LOAN AMOUNT',  value: `PKR ${formatPKR(loanAmount)}`  },
            ].map(({ label, value }) => (
              <div
                key={label}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  padding: '12px',
                }}
              >
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#8E95A5', letterSpacing: '0.12em', marginBottom: '5px' }}>
                  {label}
                </p>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: '#F2F4F8', fontWeight: 500 }}>
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Monthly EMI highlight */}
          <div
            style={{
              marginTop: '12px',
              background: 'rgba(0,85,255,0.08)',
              border: '1px solid rgba(0,85,255,0.20)',
              padding: '14px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8E95A5' }}>
              Est. Monthly
            </span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '16px', fontWeight: 700, color: '#F2F4F8', letterSpacing: '0.04em' }}>
              PKR {formatPKR(monthly)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Slider sub-component ──────────────────────────────────────── */
function SliderField({ label, value, min, max, step, format, onChange, accent }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#8E95A5', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          {label}
        </span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#F2F4F8', fontWeight: 500 }}>
          {format(value)}
        </span>
      </div>
      <div style={{ position: 'relative', height: '20px', display: 'flex', alignItems: 'center' }}>
        {/* Track fill */}
        <div
          style={{
            position: 'absolute',
            left: 0, top: '50%',
            transform: 'translateY(-50%)',
            height: '1px',
            width: '100%',
            background: 'rgba(255,255,255,0.10)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0, top: '50%',
            transform: 'translateY(-50%)',
            height: '1px',
            width: `${pct}%`,
            background: accent,
            transition: 'width 200ms',
          }}
        />
        <input
          type="range"
          min={min} max={max} step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{
            position: 'relative',
            width: '100%',
            height: '20px',
            appearance: 'none',
            WebkitAppearance: 'none',
            background: 'transparent',
            cursor: 'pointer',
            zIndex: 1,
          }}
        />
      </div>
    </div>
  );
}
