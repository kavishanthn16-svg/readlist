import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
};

export type AuthStackParamList = {
  Login: { registrationMessage?: string } | undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  BookList: undefined;
  BookDetails: { bookId: string };
};

export type TabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList> | undefined;
  Favourites: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
