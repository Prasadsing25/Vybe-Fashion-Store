
import React from 'react';

import {
  ActivityIndicator,
  View
} from 'react-native';

import {
  NavigationContainer
} from '@react-navigation/native';

import {
  createNativeStackNavigator
} from '@react-navigation/native-stack';

import { AppText } from '../components/AppText';
import { C } from '../constants/colors';
import { useAuth } from '../context/AuthContext';

import { AuthScreen } from '../screens/AuthScreen';
import { ProductScreen } from '../screens/ProductScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';

import { CheckoutScreen } from '../screens/CheckoutScreen';
import { PaymentSuccessScreen } from '../screens/PaymentSuccessScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { OrderDetailsScreen } from '../screens/OrderDetailsScreen';

import { s } from '../styles/styles';
import { MainTabs } from './MainTabs';

const Stack = createNativeStackNavigator();

export function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={s.loading}>
        <ActivityIndicator
          size="large"
          color={C.ink}
        />

        <AppText style={{ marginTop: 12, fontWeight: '800' }}>
          GETTING YOUR VYBE...
        </AppText>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >
        {!user ? (
          <>
            <Stack.Screen
              name="Welcome"
              component={WelcomeScreen}
            />

            <Stack.Screen
              name="Auth"
              component={AuthScreen}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Main"
              component={MainTabs}
            />

            <Stack.Screen
              name="Product"
              component={ProductScreen}
            />

            <Stack.Screen
              name="Checkout"
              component={CheckoutScreen}
            />

            <Stack.Screen
              name="PaymentSuccess"
              component={PaymentSuccessScreen}
            />

            <Stack.Screen
              name="Orders"
              component={OrdersScreen}
            />

            <Stack.Screen
              name="OrderDetails"
              component={OrderDetailsScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
