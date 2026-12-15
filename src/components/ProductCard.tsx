import {
  Image,
  Pressable,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../constants/products';
import { C } from '../constants/colors';
import { AppText } from './AppText';
import { s } from '../styles/styles';
import { money } from '../utils/format';

interface ProductCardProps {
  item: Product;
  onPress: () => void;
  wished: boolean;
  onWish: () => void;
}

export function ProductCard({
  item,
  onPress,
  wished,
  onWish,
}: ProductCardProps) {
  return (
    <View style={s.productCard}>
      <Pressable onPress={onPress}>
        <View style={s.productImageWrap}>
          <Image
            source={{ uri: item.image }}
            style={s.productImage}
          />

          <View style={s.tag}>
            <AppText style={s.tagText}>{item.tag}</AppText>
          </View>
        </View>

        <View style={s.productInfo}>
          <AppText style={s.productBrand}>{item.brand}</AppText>
          <AppText style={s.productName} numberOfLines={2}>
            {item.name}
          </AppText>

          <View style={s.priceRow}>
            <AppText style={s.price}>
              {money(item.price)}
            </AppText>

            <AppText style={s.oldPrice}>
              {money(item.oldPrice)}
            </AppText>
          </View>
        </View>
      </Pressable>

      <Pressable
        onPress={onWish}
        style={s.heart}
        hitSlop={8}
      >
        <Ionicons
          name={wished ? 'heart' : 'heart-outline'}
          size={19}
          color={wished ? C.red : C.ink}
        />
      </Pressable>
    </View>
  );
}
