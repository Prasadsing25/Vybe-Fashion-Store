
import React, { useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  View
} from 'react-native';

import RazorpayCheckout from 'react-native-razorpay';

import { AppText } from '../components/AppText';
import { Field } from '../components/Field';
import { Header } from '../components/Header';
import { PrimaryButton } from '../components/PrimaryButton';

import { C } from '../constants/colors';
import { PRODUCTS } from '../constants/products';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';
import { money } from '../utils/format';

import {
  createPaymentOrder,
  verifyPayment,
  ShippingAddress
} from '../services/paymentServices';

export function CheckoutScreen({ navigation }: any) {
  const { user, token, cart, clearCart } = useAuth();

  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');

  const [busy, setBusy] = useState(false);

  const items = Object.entries(cart)
    .map(([id, quantity]) => ({
      product: PRODUCTS.find(p => p.id === id),
      quantity
    }))
    .filter(
      (item): item is {
        product: (typeof PRODUCTS)[number];
        quantity: number;
      } => Boolean(item.product)
    );

  // Display only. The backend recalculates the real total.
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const payNow = async () => {
    if (!token || !user) {
      Alert.alert('Login required', 'Please log in again.');
      return;
    }

    if (!items.length) {
      Alert.alert('Empty cart', 'Add products before checkout.');
      return;
    }

    const shippingAddress: ShippingAddress = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim()
    };

    if (
      !shippingAddress.fullName ||
      !shippingAddress.phone ||
      !shippingAddress.address ||
      !shippingAddress.city ||
      !shippingAddress.state ||
      !shippingAddress.pincode
    ) {
      Alert.alert(
        'Missing details',
        'Please complete your delivery address.'
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      Alert.alert('Invalid phone', 'Enter a valid 10-digit mobile number.');
      return;
    }

    if (!/^\d{6}$/.test(pincode.trim())) {
      Alert.alert('Invalid PIN code', 'Enter a valid 6-digit PIN code.');
      return;
    }

    setBusy(true);

    try {
      // STEP 1: Ask backend to create a Razorpay order.
      const serverOrder = await createPaymentOrder(
        token,
        items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        })),
        shippingAddress
      );

      // STEP 2: Open native Razorpay checkout.
      const paymentResult = await RazorpayCheckout.open({
        key: serverOrder.keyId,
        amount: serverOrder.amount,
        currency: serverOrder.currency,
        name: 'VYBE',
        description: 'Fashion Store Purchase',
        order_id: serverOrder.razorpayOrderId,
        prefill: {
          name: fullName.trim(),
          email: user.email,
          contact: phone.trim()
        },
        theme: {
          color: '#D7F36A'
        }
      });

      // STEP 3: Send payment details to backend.
      const verified = await verifyPayment(token, {
        orderId: serverOrder.orderId,
        razorpay_order_id: paymentResult.razorpay_order_id,
        razorpay_payment_id: paymentResult.razorpay_payment_id,
        razorpay_signature: paymentResult.razorpay_signature
      });

      // STEP 4: Only after backend verification,
      // clear the cart and display success.
      if (verified.order.status !== 'PAID') {
        throw new Error('Payment has not been confirmed yet.');
      }

      await clearCart();

      navigation.replace('PaymentSuccess', {
        orderId: verified.order._id
      });

    } catch (error: any) {
      console.error('Checkout error:', error);

      const description =
        error?.description ||
        error?.message ||
        'Please try again.';

      Alert.alert(
        'Payment not completed',
        description
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={s.screen}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Header
          title="Checkout"
          subtitle="Almost yours. Complete your details."
        />

        <ScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          <AppText style={s.sectionTitle}>
            Delivery details
          </AppText>

          <Field
            label="FULL NAME"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your name"
          />

          <Field
            label="MOBILE NUMBER"
            value={phone}
            onChangeText={setPhone}
            placeholder="10-digit mobile number"
            keyboardType="phone-pad"
          />

          <Field
            label="ADDRESS"
            value={address}
            onChangeText={setAddress}
            placeholder="House number, street, area"
          />

          <Field
            label="CITY"
            value={city}
            onChangeText={setCity}
            placeholder="Enter city"
          />

          <Field
            label="STATE"
            value={state}
            onChangeText={setState}
            placeholder="Enter state"
          />

          <Field
            label="PIN CODE"
            value={pincode}
            onChangeText={setPincode}
            placeholder="6-digit PIN code"
            keyboardType="number-pad"
          />

          <View style={s.totalBox}>
            <AppText style={s.sectionTitle}>
              Order summary
            </AppText>

            {items.map(item => (
              <View
                key={item.product.id}
                style={[s.totalRow, { marginTop: 12 }]}
              >
                <AppText style={{ flex: 1, fontSize: 12 }}>
                  {item.product.name} × {item.quantity}
                </AppText>

                <AppText style={{ fontWeight: '800' }}>
                  {money(item.product.price * item.quantity)}
                </AppText>
              </View>
            ))}

            <View style={[s.totalRow, { marginTop: 18 }]}>
              <AppText style={s.sectionSub}>Subtotal</AppText>
              <AppText style={s.price}>{money(total)}</AppText>
            </View>

            <View style={[s.totalRow, { marginTop: 10 }]}>
              <AppText style={s.sectionSub}>Shipping</AppText>
              <AppText style={s.price}>FREE</AppText>
            </View>

            <View style={[s.totalRow, { marginTop: 16 }]}>
              <AppText style={s.sectionTitle}>Total</AppText>
              <AppText style={s.detailPrice}>
                {money(total)}
              </AppText>
            </View>
          </View>

          <AppText
            style={{
              color: C.muted,
              fontSize: 11,
              marginVertical: 16,
              textAlign: 'center'
            }}
          >
            Secure payment powered by Razorpay.
          </AppText>

          <PrimaryButton
            title={busy ? 'PROCESSING...' : `PAY ${money(total)}`}
            onPress={payNow}
            disabled={busy || items.length === 0}
          />

          {busy && (
            <ActivityIndicator
              color={C.ink}
              style={{ marginTop: 15 }}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
