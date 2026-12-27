export const getYearNow = (): number => {
  return new Date().getFullYear();
};

export const formatMatchDate = (date: string | null, timezone = 'America/La_Paz'): string => {
  if (!date) return 'Sin horario';

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return 'Fecha inválida';

  return new Intl.DateTimeFormat('es-BO', {
    timeZone: timezone,
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(parsed);
};
