import { api } from 'src/boot/axios';
import type { OfficialFixture } from '../interfaces/FixtureInterface';

export const fixtureService = {
  getOfficialRounds: async (championshipId: number): Promise<OfficialFixture[]> => {
    const { data } = await api.get<OfficialFixture[]>(
      `/fixture-generations/official/championships/${championshipId}/rounds`,
    );

    return data;
  },
};
