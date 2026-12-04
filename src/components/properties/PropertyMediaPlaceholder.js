export default function PropertyMediaPlaceholder({
  label,
  note = 'Verified project image pending',
  className = '',
}) {
  return (
    <div
      className={`pd-media-placeholder ${className}`.trim()}
      role="img"
      aria-label={`${label}. ${note}`}
    >
      <span className="pd-media-placeholder__mark" aria-hidden="true" />
      <span className="pd-media-placeholder__label">{label}</span>
      <span className="pd-media-placeholder__note">{note}</span>
    </div>
  );
}
