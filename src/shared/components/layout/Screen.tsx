import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useAppTheme } from '@/core/theme/useAppTheme';

interface ScreenProps extends PropsWithChildren {
  scroll?: boolean;
  padded?: boolean;
  /** Safe-area edges to inset. Screens under a navigator header usually need only the bottom. */
  edges?: Edge[];
  contentStyle?: StyleProp<ViewStyle>;
}

export const Screen = ({ children, scroll = false, padded = false, edges = [], contentStyle }: ScreenProps) => {
  const theme = useAppTheme();
  const padding = padded ? { padding: theme.spacing.md } : undefined;

  return (
    <SafeAreaView edges={edges} style={[styles.root, { backgroundColor: theme.colors.background }]}>
      {scroll ? (
        <ScrollView contentContainerStyle={[padding, contentStyle]} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.root, padding, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
});
