import type { RouteRecordRaw } from 'vue-router';
import { routeName } from '../constants/RouteConstant';

export const fixtureRoute: RouteRecordRaw = {
  path: ':id/calendar',
  name: routeName.fixtureCalendar,
  component: () => import('../pages/CalendarPage.vue'),
};
