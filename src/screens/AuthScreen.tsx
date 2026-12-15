import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../components/AppText';
import { Field } from '../components/Field';
import { PrimaryButton } from '../components/PrimaryButton';
import { C } from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { s } from '../styles/styles';

export function AuthScreen({ navigation, route }: any) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signup' | 'login'>(route.params?.mode || 'signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (route.params?.mode) setMode(route.params.mode);
  }, [route.params?.mode]);

  const submit = async () => {
    if (!email.trim() || !password.trim() || (mode === 'signup' && !name.trim())) {
      return Alert.alert('Missing details', 'Please fill in all required fields.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Alert.alert('Invalid email', 'Enter a valid email address.');
    }
    if (password.length < 6) {
      return Alert.alert('Password too short', 'Use at least 6 characters.');
    }
    setBusy(true);
    try {
      mode === 'signup'
        ? await signUp(name.trim(), email.trim().toLowerCase(), password)
        : await signIn(email.trim().toLowerCase(), password);
    } catch (e: any) {
      Alert.alert('Could not continue', e.message || 'Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={s.screen}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={s.authContent} keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => navigation.goBack()} style={s.backBtn}>
            <Ionicons name="arrow-back" size={22} />
          </Pressable>
          <View style={s.authBadge}>
            <AppText style={{ fontWeight: '900', letterSpacing: 2 }}>VYBE / YOUR NEXT FIT</AppText>
          </View>
          <AppText style={s.authTitle}>
            {mode === 'signup' ? 'Join the style club.' : 'Welcome\nback.'}
          </AppText>
          <AppText style={s.authSub}>
            {mode === 'signup'
              ? 'Create an account and Go to your store.'
              : 'Style looks better when you’re on home screen.'}
          </AppText>
          {mode === 'signup' && (
            <Field
              label="YOUR NAME"
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
            />
          )}
          <Field
            label="EMAIL ADDRESS"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
          />
          <Field
            label="PASSWORD"
            value={password}
            onChangeText={setPassword}
            placeholder="At least 6 characters"
            secureTextEntry={!show}
            right={
              <Pressable onPress={() => setShow(!show)}>
                <Ionicons
                  name={show ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={C.muted}
                />
              </Pressable>
            }
          />
          <PrimaryButton
            title={busy ? 'PLEASE WAIT...' : mode === 'signup' ? 'CREATE ACCOUNT' : 'LOG IN'}
            onPress={submit}
            disabled={busy}
            style={{ marginTop: 14 }}
          />
          {busy && <ActivityIndicator style={{ marginTop: 12 }} color={C.ink} />}
          <View style={s.switchRow}>
            <AppText style={{ color: C.muted }}>
              {mode === 'signup' ? 'Already part of VYBE?' : 'New to VYBE?'}
            </AppText>
            <Pressable onPress={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
              <AppText style={{ fontWeight: '900', textDecorationLine: 'underline' }}>
                {mode === 'signup' ? ' Log in' : ' Create account'}
              </AppText>
            </Pressable>
          </View>
          {/* <AppText style={s.legal}>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </AppText> */}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}