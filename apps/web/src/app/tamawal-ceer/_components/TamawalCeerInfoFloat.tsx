'use client';
import { useGlobalSettings } from '@/contexts/GlobalSettingsContext';

export default function TamawalCeerInfoFloat() {
  const { settings, updateSettings } = useGlobalSettings();
  const { rsvPaymentPaid, dpPaymentPaid } = settings;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        left: 24,
        zIndex: 9999,
        backgroundColor: '#07141a',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: 24,
        borderRadius: 12,
        minWidth: 189,
      }}
      data-node-id="310:120304"
    >
      <Metric
        label="Rsv. Payment"
        paid={rsvPaymentPaid}
        onPay={() => updateSettings({ rsvPaymentPaid: true })}
        onReset={() => updateSettings({ rsvPaymentPaid: false })}
      />

      {rsvPaymentPaid && (
        <Metric
          label="DP Payment"
          paid={dpPaymentPaid}
          onPay={() => updateSettings({ dpPaymentPaid: true })}
          onReset={() => updateSettings({ dpPaymentPaid: false })}
        />
      )}
    </div>
  );
}

function Metric({
  label,
  paid,
  onPay,
  onReset,
}: {
  label: string;
  paid: boolean;
  onPay: () => void;
  onReset: () => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <p
        style={{
          fontFamily: 'var(--font-ceer-text)',
          fontSize: 12,
          lineHeight: '16px',
          color: 'rgba(189,189,189,0.6)',
          margin: 0,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: paid ? 16 : 4 }}>
        <div
          onClick={!paid ? onPay : undefined}
          style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: paid ? 'default' : 'pointer' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={paid ? '/icons/ceer/icon-check.svg' : '/icons/ceer/icon-info.svg'}
            alt=""
            style={{ width: 24, height: 24 }}
          />
          <p
            style={{
              fontFamily: 'var(--font-ceer-text)',
              fontSize: 14,
              lineHeight: '23px',
              color: '#dadada',
              margin: 0,
              whiteSpace: 'nowrap',
            }}
          >
            {paid ? 'Already paid' : 'Not paid yet'}
          </p>
        </div>
        {paid && (
          <button
            onClick={onReset}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/ceer/icon-reset.svg" alt="Reset" style={{ width: 16, height: 16 }} />
          </button>
        )}
      </div>
    </div>
  );
}
