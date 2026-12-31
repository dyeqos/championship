import { parse, isValid, format } from 'date-fns';

const FORMAT_DATE = 'yyyy-MM-dd';

export const isValidDate = (fecha: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;

  const fechaParseada = parse(fecha, FORMAT_DATE, new Date());

  return isValid(fechaParseada) && format(fechaParseada, FORMAT_DATE) === fecha;
};
