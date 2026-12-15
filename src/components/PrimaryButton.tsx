import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../constants/colors';
import { s } from '../styles/styles';
import { AppText } from './AppText';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function PrimaryButton({ title, onPress, disabled, style }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[s.primaryBtn, disabled && { opacity: 0.55 }, style]}
    >
      <AppText style={s.primaryBtnText}>{title}</AppText>
      <Ionicons name="arrow-forward" size={18} color={C.ink} />
    </Pressable>
  );
}