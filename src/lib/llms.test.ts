import { describe, expect, it } from 'vitest';

import { profile } from './data';
import { demoteHeadings, skillsLines } from './llms';

describe('demoteHeadings', () => {
  it('pushes headings down by the given number of levels', () => {
    expect(demoteHeadings('# Title\n\n## Section\ntext', 2)).toBe(
      '### Title\n\n#### Section\ntext',
    );
  });

  it('never goes past level 6', () => {
    expect(demoteHeadings('##### Deep', 2)).toBe('###### Deep');
  });

  it('leaves code blocks and non-headings alone', () => {
    const markdown = '```sh\n# a comment\n```\n#hashtag\n## Real';
    expect(demoteHeadings(markdown, 2)).toBe('```sh\n# a comment\n```\n#hashtag\n#### Real');
  });
});

describe('skillsLines', () => {
  it('lists the skills on one line, followed by a blank line', () => {
    expect(skillsLines({ ...profile, skills: ['AWS', 'OpenAPI'] })).toEqual([
      'Skills: AWS, OpenAPI.',
      '',
    ]);
  });

  it('adds nothing when there are no skills', () => {
    expect(skillsLines({ ...profile, skills: [] })).toEqual([]);
  });
});
