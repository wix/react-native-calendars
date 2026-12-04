import React from 'react';
import {Text} from 'react-native';
import {render} from '@testing-library/react-native';
import XDate from 'xdate';

import ReservationList from '../index';

// #2593: the selected day has no entry, but later days do; upcoming items must still show.
describe('ReservationList with a selected day that has no items', () => {
  it('shows upcoming items when the selected day is empty', () => {
    const renderItem = item => <Text>{item.name}</Text>;
    const items = {'2024-01-06': [{name: 'Saturday item'}]};
    const {getByText} = render(
      <ReservationList
        items={items}
        renderItem={renderItem}
        selectedDay={new XDate('2024-01-05')}
        topDay={new XDate('2024-01-05')}
      />
    );
    expect(getByText('Saturday item')).toBeTruthy();
  });
});
