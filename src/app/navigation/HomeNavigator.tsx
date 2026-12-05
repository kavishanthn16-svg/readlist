import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BookDetailsScreen from '../../features/books/screens/BookDetailsScreen';
import BookListScreen from '../../features/books/screens/BookListScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeNavigator() {
  return (
    <Stack.Navigator initialRouteName="BookList">
      <Stack.Screen
        name="BookList"
        component={BookListScreen}
        options={{ title: 'Discover books' }}
      />
      <Stack.Screen
        name="BookDetails"
        component={BookDetailsScreen}
        options={{ title: 'Book details' }}
      />
    </Stack.Navigator>
  );
}
