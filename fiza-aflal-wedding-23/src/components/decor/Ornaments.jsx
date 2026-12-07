export function Corner({ pos = 'tl' }) {
  return (
    <svg className={`corner ${pos}`} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
      <path d="M2 58V14C2 7 7 2 14 2h44" />
      <path d="M8 58V20c0-6.6 5.4-12 12-12h38" strokeOpacity=".55" />
      <path d="M14 26c0-7 5-12 12-12 4 0 7 3 7 6.5S30.5 26 27 26c-2.5 0-4-1.7-4-3.6" />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" stroke="none" />
      <path d="M38 8c3 2.5 6 2.5 9 0M8 38c2.5 3 2.5 6 0 9" strokeOpacity=".8" />
    </svg>
  )
}

export function Corners() {
  return (<><Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" /></>)
}

export function Divider({ icon = 'diamond', style }) {
  return (
    <div className="divider" style={style} aria-hidden="true">
      <span />
      {icon === 'heart' ? (
        <svg viewBox="0 0 26 26" fill="currentColor"><path d="M13 22S3.5 16 3.5 9.6C3.5 6.5 5.8 4.6 8.3 4.6c2 0 3.6 1.2 4.7 3 1.1-1.8 2.7-3 4.7-3 2.5 0 4.8 1.9 4.8 5 0 6.4-9.5 12.4-9.5 12.4z" /></svg>
      ) : icon === 'rings' ? (
        <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10" cy="14" r="6" /><circle cx="16" cy="14" r="6" /><path d="M16 4.5l1.6 1.8L16 8l-1.6-1.7z" fill="currentColor" /></svg>
      ) : (
        <svg viewBox="0 0 26 26" fill="currentColor"><path d="M13 3l2.4 7.6L23 13l-7.6 2.4L13 23l-2.4-7.6L3 13l7.6-2.4z" /></svg>
      )}
      <span />
    </div>
  )
}

export function Flourish({ width = 220, style, className = '' }) {
  return (
    <svg className={className} style={{ width, height: 'auto', color: 'var(--gold)', ...style }} viewBox="0 0 220 30" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M110 15c-14-14-30-10-30 0s16 10 22 2M110 15c14-14 30-10 30 0s-16 10-22 2" />
      <path d="M78 15H6M142 15h72" strokeOpacity=".7" />
      <circle cx="110" cy="15" r="2.4" fill="currentColor" />
      <circle cx="4" cy="15" r="1.6" fill="currentColor" /><circle cx="216" cy="15" r="1.6" fill="currentColor" />
    </svg>
  )
}
