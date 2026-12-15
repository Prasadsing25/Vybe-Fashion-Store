import { SafeAreaView, ScrollView, View } from 'react-native';
import { AppText } from '../components/AppText';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants/products';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';

export function WishlistScreen({ navigation }: any) {
  const { wishlist, toggleWish } = useAuth();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <SafeAreaView style={s.screen}>
      <Header title="Your saves ♡" subtitle="All the fits you’re eyeing" />
      <ScrollView contentContainerStyle={s.productGrid}>
        {items.map((p) => (
          <View key={p.id} style={s.gridItem}>
            <ProductCard
              item={p}
              onPress={() => navigation.navigate('Product', { product: p })}
              wished
              onWish={() => toggleWish(p.id)}
            />
          </View>
        ))}
      </ScrollView>
      {!items.length && (
        <View style={s.empty}>
          <AppText style={s.emptyIcon}>♡</AppText>
          <AppText style={s.emptyTitle}>Nothing saved. Yet.</AppText>
          <AppText style={s.emptySub}>Tap the heart on a product to keep it here.</AppText>
        </View>
      )}
    </SafeAreaView>
  );
}