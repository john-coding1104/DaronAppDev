import React from 'react';
import { View } from 'react-native';
import { Provider } from 'react-redux';

import store from './src/redux/store';
import AppNav from './src/navigations';

const App = () => {
  return (
    <Provider store={store}>
      <View style={{ flex: 1 }}>
        <AppNav />
      </View>
    </Provider>
  );
};

export default App;
