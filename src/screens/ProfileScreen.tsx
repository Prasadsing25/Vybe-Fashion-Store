import {
  Alert,
  Pressable,
  SafeAreaView,
  View
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { AppText } from '../components/AppText';
import { Header } from '../components/Header';

import { C } from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';

export function ProfileScreen({ navigation }: any) {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={s.screen}>
      <Header
        title="Your space"
        subtitle="A little corner that’s all you."
      />

      <View style={s.profileCard}>
        <View style={s.profileAvatar}>
          <AppText style={{ fontSize: 30, fontWeight: '900' }}>
            {user?.name?.[0]?.toUpperCase() || 'V'}
          </AppText>
        </View>

        <AppText style={s.profileName}>
          {user?.name}
        </AppText>

        <AppText style={s.profileEmail}>
          {user?.email}
        </AppText>

        <View style={s.profileDivider} />

        <Pressable
          style={s.profileRow}
          onPress={() =>
            navigation.getParent()?.navigate('Orders')
          }
        >
          <Ionicons name="receipt-outline" size={20} />

          <AppText style={s.profileRowText}>
            My orders
          </AppText>

          <Ionicons
            name="chevron-forward"
            size={18}
            color={C.muted}
          />
        </Pressable>

        <Pressable
          style={s.profileRow}
          onPress={() =>
            Alert.alert(
              'Coming soon',
              'Account settings will be available in a future update.'
            )
          }
        >
          <Ionicons name="settings-outline" size={20} />

          <AppText style={s.profileRowText}>
            Settings
          </AppText>

          <Ionicons
            name="chevron-forward"
            size={18}
            color={C.muted}
          />
        </Pressable>

        <Pressable
          style={s.profileRow}
          onPress={() =>
            Alert.alert('VYBE', 'Fashion is a feeling. Wear yours.')
          }
        >
          <Ionicons
            name="information-circle-outline"
            size={20}
          />

          <AppText style={s.profileRowText}>
            About VYBE
          </AppText>

          <Ionicons
            name="chevron-forward"
            size={18}
            color={C.muted}
          />
        </Pressable>
      </View>

      <Pressable
        onPress={logout}
        style={s.logout}
      >
        <Ionicons
          name="log-out-outline"
          size={19}
          color={C.red}
        />

        <AppText style={{ color: C.red, fontWeight: '900' }}>
          LOG OUT
        </AppText>
      </Pressable>
    </SafeAreaView>
  );
}
