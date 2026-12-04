import XDate from 'xdate';
import {page} from '../dateutils';

const fmt = (d: XDate) => d.toString('yyyy-MM-dd');

describe('page() showSixWeeks', () => {
  it('always returns exactly 6 whole weeks, aligned and contiguous, for every month', () => {
    for (let year = 2020; year <= 2030; year++) {
      for (let month = 0; month < 12; month++) {
        for (let fdow = 0; fdow < 7; fdow++) {
          const date = new XDate(year, month, 15);
          const days = page(date, fdow, true);

          expect(days).toHaveLength(42);
          expect(days[0].getDay()).toBe(fdow || 0);
          expect(fmt(days[0])).toBeTruthy();
          for (let i = 1; i < days.length; i++) {
            expect(fmt(days[i])).toBe(fmt(days[i - 1].clone().addDays(1)));
          }
        }
      }
    }
  });

  it('includes the first and last day of the month', () => {
    const days = page(new XDate(2015, 1, 10), 0, true); // Feb 2015 starts on a Sunday and has 28 days
    expect(days.map(fmt)).toContain('2015-02-01');
    expect(days.map(fmt)).toContain('2015-02-28');
    expect(days).toHaveLength(42);
  });

  it('keeps the weekly page length when showSixWeeks is off', () => {
    const days = page(new XDate(2015, 1, 10), 0, false);
    expect(days).toHaveLength(28);
  });
});
