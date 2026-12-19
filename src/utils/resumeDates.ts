function formatDate(value?: string) {
  if (!value || value === 'Present') return value;

  const [year, month] = value.split('-');
  if (!month) return value;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(Number(year), Number(month) - 1));
}

export function dateRange(
  startDate?: string,
  endDate?: string,
  ongoingWork = false
) {
  const start = formatDate(startDate);
  const end = formatDate(
    endDate ?? (ongoingWork && startDate ? 'Present' : undefined)
  );
  if (!start) return end ?? '';
  if (!end) return start;
  return `${start} - ${end}`;
}
