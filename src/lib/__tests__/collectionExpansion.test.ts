import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_VISIBLE_PROJECTS,
  INITIAL_VISIBLE_TESTIMONIALS,
  formatIndexBadge,
  getExpansionState,
  shouldSpanFullGridRow,
} from '../collectionExpansion';
import { StaticProjectRepository } from '../../core/adapters/staticProjectRepository';
import { StaticTestimonialRepository } from '../../core/adapters/staticTestimonialRepository';

function makeMockItems(prefix: string, count: number): string[] {
  return Array.from({ length: count }, (_, idx) => `${prefix}-${idx + 1}`);
}

describe('getExpansionState — projects (INITIAL_VISIBLE_PROJECTS = 4)', () => {
  it('returns all items without expansion controls when count <= 4 (2 and 4 items)', () => {
    assert.equal(INITIAL_VISIBLE_PROJECTS, 4);

    for (const count of [2, 4]) {
      const items = makeMockItems('project', count);

      const collapsed = getExpansionState(items, INITIAL_VISIBLE_PROJECTS, false);
      assert.equal(collapsed.hasMore, false);
      assert.equal(collapsed.hiddenCount, 0);
      assert.equal(collapsed.canCollapse, false);
      assert.deepEqual(collapsed.visibleItems, items);

      const expanded = getExpansionState(items, INITIAL_VISIBLE_PROJECTS, true);
      assert.equal(expanded.hasMore, false);
      assert.equal(expanded.hiddenCount, 0);
      assert.equal(expanded.canCollapse, false);
      assert.deepEqual(expanded.visibleItems, items);
    }
  });

  it('slices to 4 when collapsed and reveals all when expanded for 5 and 12 mocked projects', () => {
    for (const count of [5, 12]) {
      const items = makeMockItems('project', count);

      const collapsed = getExpansionState(items, INITIAL_VISIBLE_PROJECTS, false);
      assert.equal(collapsed.hasMore, true);
      assert.equal(collapsed.visibleItems.length, 4);
      assert.deepEqual(collapsed.visibleItems, items.slice(0, 4));
      assert.equal(collapsed.hiddenCount, count - 4);
      assert.equal(collapsed.canCollapse, false);

      const expanded = getExpansionState(items, INITIAL_VISIBLE_PROJECTS, true);
      assert.equal(expanded.hasMore, true);
      assert.equal(expanded.visibleItems.length, count);
      assert.deepEqual(expanded.visibleItems, items);
      assert.equal(expanded.hiddenCount, count - 4);
      assert.equal(expanded.canCollapse, true);
    }
  });
});

describe('getExpansionState — testimonials (INITIAL_VISIBLE_TESTIMONIALS = 4)', () => {
  it('handles 1, 4, and 7 mocked comments accurately', () => {
    assert.equal(INITIAL_VISIBLE_TESTIMONIALS, 4);

    for (const count of [1, 4]) {
      const comments = makeMockItems('comment', count);
      const state = getExpansionState(comments, INITIAL_VISIBLE_TESTIMONIALS, false);
      assert.equal(state.hasMore, false);
      assert.equal(state.hiddenCount, 0);
      assert.equal(state.canCollapse, false);
      assert.deepEqual(state.visibleItems, comments);
    }

    const sevenComments = makeMockItems('comment', 7);
    const collapsed = getExpansionState(sevenComments, INITIAL_VISIBLE_TESTIMONIALS, false);
    assert.equal(collapsed.hasMore, true);
    assert.equal(collapsed.visibleItems.length, 4);
    assert.deepEqual(collapsed.visibleItems, sevenComments.slice(0, 4));
    assert.equal(collapsed.hiddenCount, 3);
    assert.equal(collapsed.canCollapse, false);

    const expanded = getExpansionState(sevenComments, INITIAL_VISIBLE_TESTIMONIALS, true);
    assert.equal(expanded.hasMore, true);
    assert.equal(expanded.visibleItems.length, 7);
    assert.deepEqual(expanded.visibleItems, sevenComments);
    assert.equal(expanded.hiddenCount, 3);
    assert.equal(expanded.canCollapse, true);
  });
});

describe('formatIndexBadge', () => {
  it('formats zero-based indices into two-digit badges without leading zero overflow', () => {
    assert.equal(formatIndexBadge(0), '01');
    assert.equal(formatIndexBadge(8), '09');
    assert.equal(formatIndexBadge(9), '10');
    assert.equal(formatIndexBadge(14), '15');
  });
});

describe('shouldSpanFullGridRow', () => {
  it('computes full-row span when hasFeaturedFirstItem = true for totals 1..5', () => {
    const matrix: Record<number, boolean[]> = {
      1: [true],
      2: [true, true],
      3: [true, false, false],
      4: [true, false, false, true],
      5: [true, false, false, false, false],
    };

    for (const [totalStr, expected] of Object.entries(matrix)) {
      const total = Number(totalStr);
      const actual = Array.from({ length: total }, (_, idx) =>
        shouldSpanFullGridRow(idx, total, true),
      );
      assert.deepEqual(actual, expected, `Failed for total=${total} with featured first item`);
    }
  });

  it('computes full-row span when hasFeaturedFirstItem = false for totals 1..4', () => {
    const matrix: Record<number, boolean[]> = {
      1: [true],
      2: [false, false],
      3: [false, false, true],
      4: [false, false, false, false],
    };

    for (const [totalStr, expected] of Object.entries(matrix)) {
      const total = Number(totalStr);
      const actual = Array.from({ length: total }, (_, idx) =>
        shouldSpanFullGridRow(idx, total, false),
      );
      assert.deepEqual(actual, expected, `Failed for total=${total} without featured first item`);
    }
  });

  it('returns false for out-of-range indices or empty totals', () => {
    assert.equal(shouldSpanFullGridRow(0, 0, true), false);
    assert.equal(shouldSpanFullGridRow(-1, 2, false), false);
    assert.equal(shouldSpanFullGridRow(2, 2, false), false);
  });
});

describe('Static repositories', () => {
  it('StaticProjectRepository returns Matheus portfolio as project 2 with expected link and image', async () => {
    const repo = new StaticProjectRepository();
    const projects = await repo.getProjects();
    const matheusProject = projects.find(project => project.id === '2');

    assert.ok(matheusProject, 'Expected project with id "2" to exist');
    assert.equal(matheusProject.link, 'https://portifolio-matheus-mt.vercel.app/');
    assert.equal(matheusProject.image, '/matheus-portifolio-image.jpeg');
  });

  it('StaticTestimonialRepository returns testimonial 1 with exact author "Matheus" and rating 5', async () => {
    const repo = new StaticTestimonialRepository();
    const testimonials = await repo.getTestimonials();
    const first = testimonials.find(item => item.id === '1');

    assert.ok(first, 'Expected testimonial with id "1" to exist');
    assert.equal(first.author, 'Matheus');
    assert.equal(first.rating, 5);
    assert.ok(first.comment.pt.trim().length > 0);
    assert.ok(first.comment.en.trim().length > 0);
  });
});
