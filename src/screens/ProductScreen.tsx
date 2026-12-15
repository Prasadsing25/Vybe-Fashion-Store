import React from 'react';
import { Alert, Image, Pressable, SafeAreaView, ScrollView, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';
import { C } from '../constants/colors';
import { Product } from '../constants/products';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';
import { money } from '../utils/format';

export function ProductScreen({ route, navigation }: any) {
  const p: Product = route.params.product;
  const { wishlist, toggleWish, addCart } = useAuth();
  const wished = wishlist.includes(p.id);

  return (
    <SafeAreaView style={s.screen}>
      <ScrollView>
        <View style={s.detailImageWrap}>
          <Image source={{ uri: p.image }} style={s.detailImage} />
          <Pressable onPress={() => navigation.goBack()} style={s.detailBack}>
            <Ionicons name="arrow-back" size={22} />
          </Pressable>
          <Pressable onPress={() => toggleWish(p.id)} style={s.detailHeart}>
            <Ionicons name={wished ? 'heart' : 'heart-outline'} size={22} color={wished ? C.red : C.ink} />
          </Pressable>
        </View>
        <View style={s.detailContent}>
          <AppText style={s.productBrand}>
            {p.brand} / {p.category.toUpperCase()}
          </AppText>
          <AppText style={s.detailTitle}>{p.name}</AppText>
          <View style={s.priceRow}>
            <AppText style={s.detailPrice}>{money(p.price)}</AppText>
            <AppText style={s.oldPrice}>{money(p.oldPrice)}</AppText>
            <View style={s.discount}>
              <AppText style={{ fontWeight: '900', fontSize: 10 }}>
                {Math.round((1 - p.price / p.oldPrice) * 100)}% OFF
              </AppText>
            </View>
          </View>
          <AppText style={s.detailDesc}>
            A fresh essential for your everyday rotation. Easy to style, made to stand out, and ready
            to become your new go-to.
          </AppText>
          <View style={s.detailMeta}>
            <AppText style={s.metaText}>✓  Quality checked</AppText>
            <AppText style={s.metaText}>✓  Easy returns</AppText>
          </View>
          <PrimaryButton
            title="ADD TO BAG"
            onPress={() => {
              addCart(p.id);
              Alert.alert('Added to bag', p.name + ' is in your cart.');
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}