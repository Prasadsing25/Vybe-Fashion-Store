
import React from 'react';

import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  View
} from 'react-native';

import { AppText } from '../components/AppText';
import { Header } from '../components/Header';
import { PrimaryButton } from '../components/PrimaryButton';

import { PRODUCTS } from '../constants/products';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';
import { money } from '../utils/format';

export function CartScreen({ navigation }: any) {
  const { cart, changeCart } = useAuth();

  const items = Object.entries(cart)
    .map(([id, qty]) => ({
      product: PRODUCTS.find(p => p.id === id),
      qty
    }))
    .filter(
      (x): x is {
        product: NonNullable<typeof x.product>;
        qty: number
      } => Boolean(x.product)
    );

  const total = items.reduce(
    (sum, x) => sum + x.product.price * x.qty,
    0
  );

  return (
    <SafeAreaView style={s.screen}>
      <Header
        title="The cart 🛍"
        subtitle="Your next favourite things"
      />

      <ScrollView
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 40
        }}
      >
        {items.map(({ product: p, qty }) => (
          <View key={p.id} style={s.cartItem}>
            <Image
              source={{ uri: p.image }}
              style={s.cartImage}
            />

            <View style={{ flex: 1 }}>
              <AppText style={s.productBrand}>
                {p.brand}
              </AppText>

              <AppText style={s.productName}>
                {p.name}
              </AppText>

              <AppText style={s.price}>
                {money(p.price)}
              </AppText>

              <View style={s.qtyRow}>
                <Pressable
                  onPress={() => changeCart(p.id, -1)}
                  style={s.qtyBtn}
                >
                  <AppText>−</AppText>
                </Pressable>

                <AppText style={{ fontWeight: '800' }}>
                  {qty}
                </AppText>

                <Pressable
                  onPress={() => changeCart(p.id, 1)}
                  style={s.qtyBtn}
                >
                  <AppText>+</AppText>
                </Pressable>
              </View>
            </View>
          </View>
        ))}

        {!items.length && (
          <View style={s.empty}>
            <AppText style={s.emptyIcon}>🛍</AppText>
            <AppText style={s.emptyTitle}>
              Your cart is taking a nap.
            </AppText>
            <AppText style={s.emptySub}>
              Add something you love and it’ll show up here.
            </AppText>
          </View>
        )}

        {items.length > 0 && (
          <View style={s.totalBox}>
            <View style={s.totalRow}>
              <AppText style={s.sectionSub}>Subtotal</AppText>
              <AppText style={s.price}>
                {money(total)}
              </AppText>
            </View>

            <AppText style={s.legal}>
              Free shipping. Final price is calculated by our server.
            </AppText>

            <PrimaryButton
              title="PROCEED TO CHECKOUT"
              onPress={() =>
                navigation.getParent()?.navigate('Checkout')
              }
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
