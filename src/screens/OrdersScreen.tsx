
import React, { useCallback, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  SafeAreaView,
  View,
  Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { AppText } from '../components/AppText';
import { Header } from '../components/Header';
import { C } from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';
import { money } from '../utils/format';

import {
  getMyOrders,
  StoreOrder
} from '../services/paymentServices';

export function OrdersScreen({ navigation }: any) {
  const { token } = useAuth();

  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const result = await getMyOrders(token);
      setOrders(result.orders);
    } catch (error: any) {
      Alert.alert('Orders', error.message || 'Unable to load orders.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener(
      'focus',
      loadOrders
    );

    return unsubscribe;
  }, [navigation, loadOrders]);

  const renderOrder = ({ item }: { item: StoreOrder }) => {
    const firstItem = item.items[0];

    return (
      <Pressable
        onPress={() =>
          navigation.navigate('OrderDetails', {
            orderId: item._id
          })
        }
        style={{
          backgroundColor: C.white,
          borderRadius: 16,
          padding: 14,
          marginBottom: 14,
          borderWidth: 1,
          borderColor: C.line
        }}
      >
        <View style={{ flexDirection: 'row', gap: 13 }}>
          {firstItem?.image ? (
            <Image
              source={{ uri: firstItem.image }}
              style={{
                width: 85,
                height: 95,
                borderRadius: 12,
                backgroundColor: C.soft
              }}
            />
          ) : null}

          <View style={{ flex: 1 }}>
            <AppText style={s.productBrand}>
              ORDER #{item._id.slice(-8).toUpperCase()}
            </AppText>

            <AppText
              style={{
                fontSize: 14,
                fontWeight: '900',
                marginTop: 6
              }}
            >
              {firstItem?.name || 'VYBE Order'}
            </AppText>

            <AppText
              style={{
                color: C.muted,
                fontSize: 11,
                marginTop: 5
              }}
            >
              {item.items.length} product(s)
            </AppText>

            <AppText style={[s.price, { marginTop: 8 }]}>
              {money(item.total)}
            </AppText>

            <AppText
              style={{
                color: item.status === 'PAID'
                  ? '#438B4C'
                  : item.status === 'FAILED'
                    ? C.red
                    : '#B17A25',
                fontSize: 10,
                fontWeight: '900',
                marginTop: 7
              }}
            >
              {item.status}
            </AppText>
          </View>

          <Ionicons
            name="chevron-forward"
            size={19}
            color={C.muted}
          />
        </View>

        <AppText
          style={{
            fontSize: 10,
            color: C.muted,
            marginTop: 12
          }}
        >
          {new Date(item.createdAt).toLocaleDateString('en-IN')}
        </AppText>
      </Pressable>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={s.screen}>
        <Header title="My orders" />
        <ActivityIndicator
          size="large"
          color={C.ink}
          style={{ marginTop: 50 }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.screen}>
      <Header
        title="My orders"
        subtitle="Every fit you've ordered."
      />

      <FlatList
        data={orders}
        keyExtractor={item => item._id}
        renderItem={renderOrder}
        contentContainerStyle={{
          padding: 20,
          flexGrow: 1
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadOrders();
            }}
          />
        }
        ListEmptyComponent={
          <View style={s.empty}>
            <AppText style={s.emptyIcon}>📦</AppText>
            <AppText style={s.emptyTitle}>
              No orders yet.
            </AppText>
            <AppText style={s.emptySub}>
              Your next favourite fit is waiting for you.
            </AppText>
          </View>
        }
      />
    </SafeAreaView>
  );
}
