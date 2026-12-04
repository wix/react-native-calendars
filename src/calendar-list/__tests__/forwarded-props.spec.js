import React from 'react';
import {FlatList} from 'react-native';
import {render} from '@testing-library/react-native';
import {CalendarList, Day} from '../../index';
import DayDirect from '../../calendar/day';

describe('CalendarList forwarded props', () => {
  it('passes maintainVisibleContentPosition through to the FlatList', () => {
    const config = {minIndexForVisible: 0};
    const {UNSAFE_getByType} = render(<CalendarList maintainVisibleContentPosition={config}/>);
    expect(UNSAFE_getByType(FlatList).props.maintainVisibleContentPosition).toEqual(config);
  });

  it('exports the Day component for custom day renderers', () => {
    expect(Day).toBe(DayDirect);
  });
});
