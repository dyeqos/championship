import type { RouteRecordRaw } from 'vue-router';
import { routeName } from '../constants/RouteConstant';
import { fixtureRoute } from '../../fixture/router/FixtureRoute';

export const championshipRoute: RouteRecordRaw[] = [
  {
    path: '',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: routeName.championshipMain,
        component: () => import('../pages/MainPage.vue'),
      },
      {
        path: ':id/configuration',
        name: routeName.championshipConfiguration,
        component: () => import('../pages/ConfigurationPage.vue'),
      },
      fixtureRoute,
    ],
  },
];
