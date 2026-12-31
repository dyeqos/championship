import { weekDay } from 'src/platform/constants/WeekDayConstant';

export const dayLabel = (day: number) =>
  weekDay.find((option) => option.value === day)?.label ?? '';
