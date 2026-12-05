import { describe, expect, it } from 'vitest';

import type { Reference } from './schemas';
import { listCurrentVentures } from './ventures';

const reference = (
  id: string,
  group: Reference['group'],
  status?: Reference['status'],
): Reference => ({
  id,
  group,
  title: id,
  summary: 'Summary.',
  links: [],
  ...(status ? { status } : {}),
});

describe('listCurrentVentures', () => {
  it('lists running and in-development ventures in file order, not stopped ones or other groups', () => {
    const references = [
      reference('built', 'ventures', 'in-development'),
      reference('stopped', 'ventures', 'discontinued'),
      reference('standard', 'standards'),
      reference('running', 'ventures', 'active'),
    ];
    expect(listCurrentVentures(references)).toEqual(['built', 'running']);
  });
});
