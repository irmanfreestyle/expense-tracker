import { memo } from 'react';
import { View } from 'react-native';
import { IconButton, List } from 'react-native-paper';

import type { Label } from '../domain/label.types';
import { LabelAvatar } from './LabelAvatar';

interface LabelListItemProps {
  label: Label;
  onPress: (label: Label) => void;
  onDelete: (label: Label) => void;
}

export const LabelListItem = memo(({ label, onPress, onDelete }: LabelListItemProps) => (
  <List.Item
    title={label.name}
    onPress={() => onPress(label)}
    left={({ style }) => (
      <View style={style}>
        <LabelAvatar label={label} size={36} />
      </View>
    )}
    right={({ style }) => (
      <View style={style}>
        <IconButton icon="trash-can-outline" onPress={() => onDelete(label)} accessibilityLabel={`Delete ${label.name}`} />
      </View>
    )}
  />
));

LabelListItem.displayName = 'LabelListItem';
