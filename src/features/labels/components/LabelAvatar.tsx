import { Avatar } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

import type { Label } from '../domain/label.types';

interface LabelAvatarProps {
  label: Pick<Label, 'name' | 'color'> | null | undefined;
  size?: number;
}

/** Colored circle with the label's initial; a gray tag icon when unlabeled. */
export const LabelAvatar = ({ label, size = 40 }: LabelAvatarProps) => {
  const theme = useAppTheme();

  if (!label) {
    return <Avatar.Icon size={size} icon="tag-off-outline" color={theme.colors.onPrimary} style={{ backgroundColor: theme.custom.unlabeled }} />;
  }

  const initial = label.name.trim().charAt(0).toUpperCase() || '?';
  return <Avatar.Text size={size} label={initial} color={theme.colors.onPrimary} style={{ backgroundColor: label.color }} />;
};
