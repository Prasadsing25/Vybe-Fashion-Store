
import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  View,
  Alert
} from 'react-native';

import { AppText } from '../components/AppText';
import { Header } from '../components/Header';
import { C } from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';
import { money } from '../utils/format';

import {
  getOrderById,
  StoreOrder
} from '../services/paymentServices';

export function OrderDetailsScreen({ route }: any) {
  const { orderId } = route.params;
  const { token } = useAuth();

  const [order, setOrder] = useState<StoreOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrder() {
      try {
        if (!token) return;

        const result = await getOrderById(token, orderId);
        setOrder(result.order);
      } catch (error: any) {
        Alert.alert(
          'Order details',
          error.message || 'Unable to load order.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadOrder();
  }, [token, orderId]);

  if (loading) {
    return (
      <SafeAreaView style={s.screen}>
        <Header title="Order details" />
        <ActivityIndicator
          size="large"
          color={C.ink}
          style={{ marginTop: 40 }}
        />
      </SafeAreaView>
    );
  }

  if (!order) {
    return (
      <SafeAreaView style={s.screen}>
        <Header title="Order details" />
        <AppText style={{ textAlign: 'center', marginTop: 40 }}>
          Order not found.
        </AppText>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.screen}>
      <Header title="Order details" />

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={s.totalBox}>
          <AppText style={s.productBrand}>ORDER ID</AppText>
          <AppText style={{ fontWeight: '900', marginTop: 5 }}>
            {order._id}
          </AppText>

          <AppText
            style={{
              color: order.status === 'PAID'
                ? '#438B4C'
                : order.status === 'FAILED'
                  ? C.red
                  : '#B17A25',
              fontWeight: '900',
              marginTop: 13
            }}
          >
            {order.status}
          </AppText>

          <AppText style={s.legal}>
            {new Date(order.createdAt).toLocaleString('en-IN')}
          </AppText>
        </View>

        <AppText style={[s.sectionTitle, { marginTop: 25 }]}>
          Products
        </AppText>

        {order.items.map((item, index) => (
          <View
            key={`${item.productId}-${index}`}
            style={s.cartItem}
          >
            <Image
              source={{ uri: item.image }}
              style={s.cartImage}
            />

            <View style={{ flex: 1 }}>
              <AppText style={s.productBrand}>
                {item.brand}
              </AppText>

              <AppText style={s.productName}>
                {item.name}
              </AppText>

              <AppText style={s.sectionSub}>
                Quantity: {item.quantity}
              </AppText>

              <AppText style={s.price}>
                {money(item.lineTotal)}
              </AppText>
            </View>
          </View>
        ))}

        <AppText style={[s.sectionTitle, { marginTop: 25 }]}>
          Delivery address
        </AppText>

        <View style={s.totalBox}>
          <AppText style={{ fontWeight: '900' }}>
            {order.shippingAddress.fullName}
          </AppText>

          <AppText style={s.sectionSub}>
            {order.shippingAddress.phone}
          </AppText>

          <AppText style={[s.sectionSub, { marginTop: 8 }]}>
            {order.shippingAddress.address},{' '}
            {order.shippingAddress.city},{' '}
            {order.shippingAddress.state} -{' '}
            {order.shippingAddress.pincode}
          </AppText>
        </View>

        <AppText style={[s.sectionTitle, { marginTop: 25 }]}>
          Payment summary
        </AppText>

        <View style={s.totalBox}>
          <View style={s.totalRow}>
            <AppText style={s.sectionSub}>Subtotal</AppText>
            <AppText style={s.price}>
              {money(order.subtotal)}
            </AppText>
          </View>

          <View style={[s.totalRow, { marginTop: 10 }]}>
            <AppText style={s.sectionSub}>Shipping</AppText>
            <AppText style={s.price}>
              {money(order.shippingFee)}
            </AppText>
          </View>

          <View style={[s.totalRow, { marginTop: 15 }]}>
            <AppText style={s.sectionTitle}>Total</AppText>
            <AppText style={s.detailPrice}>
              {money(order.total)}
            </AppText>
          </View>

          <AppText style={[s.sectionSub, { marginTop: 12 }]}>
            Payment: {order.paymentMethod}
          </AppText>

          <AppText style={s.sectionSub}>
            Payment status: {order.paymentStatus}
          </AppText>

          {order.razorpayPaymentId ? (
            <AppText style={s.legal}>
              Payment ID: {order.razorpayPaymentId}
            </AppText>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
