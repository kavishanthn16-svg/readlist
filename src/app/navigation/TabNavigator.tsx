import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather, {
  type FeatherIconName,
} from '@react-native-vector-icons/feather';

import FavouritesScreen from '../../features/favourites/screens/FavouritesScreen';
import HomeNavigator from './HomeNavigator';
import type { TabParamList } from './types';
import { useTheme } from '../../theme/ThemeProvider';

const Tab = createBottomTabNavigator<TabParamList>();

const tabIcons: Record<keyof TabParamList, FeatherIconName> = {
  Home: 'home',
  Favourites: 'heart',
};

function renderTabIcon(iconName: FeatherIconName, color: string, size: number) {
  return <Feather name={iconName} color={color} size={size} />;
}

export default function TabNavigator() {
  const { colors, typography } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, minHeight: 56 },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontSize: typography.fontSize.xs,
          fontWeight: typography.fontWeight.medium,
        },
        tabBarIcon: ({ color, size }) =>
          renderTabIcon(tabIcons[route.name], color, size),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeNavigator}
        options={{
          title: 'Home',
          tabBarAccessibilityLabel: 'Home tab',
        }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          title: 'Favourites',
          tabBarAccessibilityLabel: 'Favourites tab',
        }}
      />
    </Tab.Navigator>
  );
}
