import { Image, Pressable, SafeAreaView, StatusBar, View } from 'react-native';
import { AppText } from '../components/AppText';
import { PrimaryButton } from '../components/PrimaryButton';
import { s } from '../styles/styles';

export function WelcomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={s.welcome}>
      <StatusBar barStyle="dark-content" />
      <View style={s.welcomeTop}>
        <View style={s.logoMark}>
          <AppText style={s.logoMarkText}>V.</AppText>
        </View>
        <AppText style={s.wordmark}>VYBE</AppText>
        <AppText style={s.logoCaption}>STYLE HAS NO RULES.</AppText>
      </View>
      <View style={s.heroWrap}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'}}
          style={s.heroImage}
        />
        <View style={s.heroSticker}>
          <AppText style={s.stickerText}>NEW SEASON{'\n'}NEW ENERGY ✳</AppText>
        </View>
      </View>
      <View style={s.welcomeBottom}>
        <AppText style={s.heroTitle}>
          Your style.{'\n'}Your <AppText style={{ color: '#78952B' }}>rules.</AppText>
        </AppText>
        <AppText style={s.heroSub}>
          Discover the pieces that make every fit feel like you.
        </AppText>
        <PrimaryButton
          title="LET’S GET STARTED"
          onPress={() => navigation.navigate('Auth', { mode: 'signup' })}
        />
        <Pressable
          onPress={() => navigation.navigate('Auth', { mode: 'login' })}
          style={s.inlineLink}
        >
          <AppText style={s.inlineText}>
            Already have an account? <AppText style={{ fontWeight: '900' }}>Log in</AppText>
          </AppText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}