import { describe, expect, test, vi } from 'vitest';

vi.mock('@config', () => ({
  default: {
    i18n: { locales: ['en', 'fr'] },
    detail_pages: { models: { people: {} } }
  }
}));

vi.mock('@services/coreData/factory', () => ({
  default: {
    getService: (model: string) => ({
      getAll: async () => ({ [model]: [{ uuid: 'a' }, { uuid: 'b' }] })
    })
  }
}));

import { getDetailPagePaths, groupRelationships } from '@utils/detailPages';

describe('getDetailPagePaths', () => {
  test('returns one route per record per locale for a model with a configured detail page', async () => {
    const routes = await getDetailPagePaths('people' as any);

    expect(routes).toHaveLength(4);
    expect(routes).toContainEqual({ params: { lang: 'en', uuid: 'a' } });
    expect(routes).toContainEqual({ params: { lang: 'fr', uuid: 'b' } });
  });

  test('returns no routes for a model without a configured detail page', async () => {
    const routes = await getDetailPagePaths('places' as any);

    expect(routes).toEqual([]);
  });
});

describe('groupRelationships', () => {
  const records = [
    { uuid: '1', project_model_relationship_uuid: 'a' },
    { uuid: '2', project_model_relationship_uuid: 'b' },
    { uuid: '3', project_model_relationship_uuid: 'b', project_model_relationship_inverse: true },
    { uuid: '4', project_model_relationship_uuid: 'c' }
  ];

  test('groups by relationship, omitting excluded relationships', () => {
    const relations = groupRelationships(records, ['c']);

    expect(Object.keys(relations)).toEqual(['a', 'b', 'b_inverse']);
  });

  test('returns only the included relationships when includes is provided', () => {
    const relations = groupRelationships(records, [], ['b']);

    expect(Object.keys(relations)).toEqual(['b', 'b_inverse']);
  });
});
