export const concatString = (...args: (string | null | undefined)[]): string | null => {
  if (!args.length) return null;
  return args.filter((s): s is string => s != null).join('');
};

export const getInitialsName = (initialsName: string) => {
  const name = (initialsName ?? '').trim();
  const parts = name.split(' ').filter((part) => part.length > 0);

  if (parts.length === 0) return '';

  const firstPart = parts[0] ?? '';
  if (parts.length === 1) return firstPart.slice(0, 2).toUpperCase();

  const secondPart = parts[1] ?? '';
  const first = firstPart[0] ?? '';
  const second = secondPart[0] ?? '';
  return `${first}${second}`.toUpperCase();
};
