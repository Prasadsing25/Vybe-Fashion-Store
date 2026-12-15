import React, { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../components/AppText';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { C } from '../constants/colors';
import { BRANDS, CATEGORIES, PRODUCTS } from '../constants/products';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';

export function HomeScreen({ navigation }: any) {
  const { user, wishlist, toggleWish } = useAuth();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (category === 'All' || p.category === category) &&
          (p.name + ' ' + p.brand).toLowerCase().includes(query.toLowerCase())
      ),
    [category, query]
  );

  const topBrands = useMemo(() => BRANDS.slice(0, 5), []);
  const bottomBrands = useMemo(() => BRANDS.slice(5, 10), []);

  const open = (p: (typeof PRODUCTS)[number]) =>
    navigation.navigate('Product', { product: p });

  const renderBrandChip = (b: string, index: number) => (
    <View
      key={b}
      style={[s.brandChip, index % 3 === 0 && { backgroundColor: C.lime }]}
    >
      <AppText style={s.brandText}>{b}</AppText>
    </View>
  );

  return (
    <SafeAreaView style={s.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View style={s.homeTop}>
          <View>
            <AppText style={{fontWeight: "900"}} >
              HEY, {user?.name?.split(' ')[0]?.toUpperCase() || 'YOU'} ✌
            </AppText>
            <AppText style={s.homeTitle}>
              SpotLight ON{'\n'}
              <AppText style={{ color: '#94b637' }}>next vibe.</AppText>
            </AppText>
          </View>
          <View style={s.avatar}>
            <AppText style={{ fontWeight: '900'}}>
              {user?.name?.[0]?.toUpperCase() || 'V'}
            </AppText>
          </View>
        </View>

        <View style={s.searchBox}>
          <Ionicons name="search" size={19} color={C.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search fits, brands, styles..."
            placeholderTextColor="#99968E"
            style={s.searchInput}
          />
          <Ionicons name="options-outline" size={20} color={C.ink} />
        </View>

        <View style={s.promo}>
          <View style={{ flex: 1 }}>
            <AppText style={s.promoEyebrow}>THE Store YOU WAITED FOR</AppText>
            <AppText style={s.promoTitle}>Style That Defines You</AppText>
            <AppText style={s.promoSmall}>Up to 40% off selected styles</AppText>
            <Pressable style={s.promoButton} onPress={() => setCategory('All')}>
              <AppText style={s.promoButtonText}>SHOP Now ↗</AppText>
            </Pressable>
          </View>
          <View style={s.promoCircle}>
            <AppText style={s.promoCircleText}>Don't{'\n'}Delay</AppText>
          </View>
        </View>

        <Header title="Top Brands" subtitle="The names setting the mood" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.brandRow}
        >
          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {topBrands.map((b, i) => renderBrandChip(b, i))}
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {bottomBrands.map((b, i) => renderBrandChip(b, i + 5))}
            </View>
          </View>
        </ScrollView>

        <View style={s.sectionHead}>
          <View>
            <AppText style={s.sectionTitle}>Collections</AppText>
          </View>
          <AppText style={s.countText}>{filtered.length} ITEMS</AppText>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.categoryRow}
        >
          {CATEGORIES.map((c) => (
            <Pressable
              key={c}
              onPress={() => setCategory(c)}
              style={[s.categoryPill, category === c && s.categoryActive]}
            >
              <AppText
                style={[s.categoryText, category === c && { color: C.white }]}
              >
                {c}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>

        <View style={s.productGrid}>
          {filtered.map((p) => (
            <View key={p.id} style={s.gridItem}>
              <ProductCard
                item={p}
                onPress={() => open(p)}
                wished={wishlist.includes(p.id)}
                onWish={() => toggleWish(p.id)}
              />
            </View>
          ))}
        </View>

        {filtered.length === 0 && (
          <AppText style={{ textAlign: 'center', padding: 30, color: C.muted }}>
            No products found. Try another search.
          </AppText>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}