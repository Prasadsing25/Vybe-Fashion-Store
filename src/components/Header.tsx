import React, { ReactNode } from 'react';
import { View } from 'react-native';
import { s } from '../styles/styles';
import { AppText } from './AppText';

interface HeaderProps {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}

export function Header({ title, subtitle, right }: HeaderProps) {
  return (
    <View style={s.header}>
      <View>
        <AppText style={s.headerTitle}>{title}</AppText>
        {subtitle ? <AppText style={s.headerSub}>{subtitle}</AppText> : null}
      </View>
      {right}
    </View>
  );
}