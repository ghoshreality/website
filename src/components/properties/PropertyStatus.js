export default function PropertyStatus({ property }) {
  const rows = [
    { label: 'Project status', value: property.status },
    { label: 'Expected possession', value: property.possession },
    { label: 'Tower details', value: property.towerDetails },
    {
      label: 'RERA registration',
      value: property.reraNumber
        ? property.reraRegistered === true
          ? `Registered · ${property.reraNumber}`
          : property.reraNumber
        : property.reraRegistered === true
          ? 'Registered'
          : null,
    },
    { label: 'Other registration details', value: property.registrationDetails },
  ];
  const visibleRows = property.clientReviewMode
    ? rows
    : rows.filter((row) => row.value);

  if (visibleRows.length === 0) return null;

  return (
    <section
      id="status"
      className="pd-section"
      aria-labelledby="pd-status-heading"
    >
      <div className="container-editorial">
        <div className="pd-status-section">
          <div className="pd-status-section__intro">
            <span className="eyebrow">Project Status & Legal</span>
            <h2 className="pd-section__heading" id="pd-status-heading">
              Project and legal details.
            </h2>
          </div>

          <dl className="pd-status-section__list">
            {visibleRows.map((row) => (
              <div className="pd-status-section__row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>
                  {row.value || 'Pending verification from official project documents'}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
