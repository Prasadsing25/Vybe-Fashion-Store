import React, { ReactNode } from 'react';
import { KeyboardTypeOptions, TextInput, View } from 'react-native';
import { s } from '../styles/styles';
import { AppText } from './AppText';

interface FieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  right?: ReactNode;
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  right,
}: FieldProps) {
  return (
    <View style={s.fieldWrap}>
      <AppText style={s.fieldLabel}>{label}</AppText>
      <View style={s.inputRow}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A5A29B"
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
          style={s.input}
        />
        {right}
      </View>
    </View>
  );
}