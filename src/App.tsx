import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createStaticNavigation } from '@react-navigation/native'
import ProductScreen from './screens/ProductScreen';
import { Provider } from 'react-redux';
import { persistor, store } from './store';
import { PersistGate } from 'redux-persist/integration/react';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

type RootStackParamList = {
  ProductScreen: undefined
  ProductDetailsScreen: undefined
}

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

const stackNavigator = createNativeStackNavigator({
  initialRouteName: 'ProductScreen',
  screens: {
    ProductScreen,
    ProductDetailsScreen
  }
});

const Navigation = createStaticNavigation(stackNavigator);

const App = () => {
  return (
    <GestureHandlerRootView>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <Navigation />
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  )
}

export default App;