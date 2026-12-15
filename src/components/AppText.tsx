import React from 'react';
import { Text, TextProps } from 'react-native';
import { C } from '../constants/colors';
// 
export function AppText({ children, style, ...props }: TextProps) {
  return (
    <Text {...props} style={[{ color: C.ink }, style]}>
      {children}
    </Text>
  );
}