/** Shared eyebrow label — JetBrains Mono, cobalt, uppercase */
export default function SectionEyebrow({ children }) {
  return (
    <p
      style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.25em',
        color: '#0055FF',
        textTransform: 'uppercase',
        marginBottom: '14px',
      }}
    >
      {children}
    </p>
  );
}
