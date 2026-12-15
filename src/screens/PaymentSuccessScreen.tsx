import { SafeAreaView, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';
import { C } from '../constants/colors';
import { s } from '../styles/styles';

export function PaymentSuccessScreen({ navigation, route }: any) {
  const { orderId } = route.params;

  return (
    <SafeAreaView style={s.screen}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 25
        }}
      >
        <View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: C.lime,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Ionicons name="checkmark" size={55} color={C.ink} />
        </View>

        <AppText
          style={{
            fontSize: 29,
            fontWeight: '900',
            marginTop: 25
          }}
        >
          Payment successful!
        </AppText>

        <AppText
          style={{
            color: C.muted,
            textAlign: 'center',
            marginTop: 10,
            lineHeight: 22
          }}
        >
          Your VYBE order has been confirmed. Get ready for your next favourite fit!
        </AppText>

        <AppText
          style={{
            marginTop: 20,
            fontSize: 11,
            color: C.muted,
            textAlign: 'center'
          }}
        >
          ORDER ID
        </AppText>

        <AppText
          style={{
            fontSize: 12,
            fontWeight: '900',
            marginTop: 5
          }}
        >
          {orderId}
        </AppText>

        <View style={{ width: '100%', marginTop: 35 }}>
          <PrimaryButton
            title="VIEW MY ORDERS"
            onPress={() => navigation.replace('Orders')}
          />

          <View style={{ height: 12 }} />

          <PrimaryButton
            title="CONTINUE SHOPPING"
            onPress={() => navigation.navigate('Main')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
