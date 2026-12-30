import { useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useController, useWatch } from 'react-hook-form';

import type { RootStackScreenProps } from '@/core/navigation/types';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { FormTextField } from '@/shared/components/form/FormTextField';
import { ColorPicker } from '@/shared/components/inputs/ColorPicker';
import { Screen } from '@/shared/components/layout/Screen';

import { LabelChip } from '../components/LabelChip';
import { LABEL_NAME_MAX_LENGTH } from '../domain/label.schema';
import { LABEL_COLORS } from '../domain/labelPalette';
import { useDeleteLabel } from '../hooks/useDeleteLabel';
import { useLabelForm } from '../hooks/useLabelForm';

export const LabelFormScreen = ({ navigation, route }: RootStackScreenProps<'LabelForm'>) => {
  const theme = useAppTheme();
  const { form, existing, isEditing, submit } = useLabelForm({
    labelId: route.params?.labelId,
    onSaved: navigation.goBack,
  });
  const deleteLabel = useDeleteLabel();
  const { field: colorField } = useController({ control: form.control, name: 'color' });
  const [name, color] = useWatch({ control: form.control, name: ['name', 'color'] });

  useLayoutEffect(() => {
    navigation.setOptions({ title: isEditing ? 'Edit label' : 'New label' });
  }, [navigation, isEditing]);

  const handleDelete = async () => {
    if (existing && (await deleteLabel(existing))) navigation.goBack();
  };

  return (
    <Screen scroll padded edges={['bottom']} contentStyle={styles.content}>
      <View style={styles.preview}>
        <LabelChip label={{ name: name.trim() || 'Label name', color }} />
      </View>

      <FormTextField
        control={form.control}
        name="name"
        label="Name"
        autoFocus={!isEditing}
        maxLength={LABEL_NAME_MAX_LENGTH}
        returnKeyType="done"
        onSubmitEditing={submit}
      />

      <View style={styles.section}>
        <Text variant="labelLarge" style={{ color: theme.colors.onSurfaceVariant }}>
          Color
        </Text>
        <ColorPicker value={colorField.value} colors={LABEL_COLORS} onChange={colorField.onChange} />
      </View>

      <Button mode="contained" onPress={submit} loading={form.formState.isSubmitting} disabled={form.formState.isSubmitting}>
        {isEditing ? 'Save changes' : 'Create label'}
      </Button>
      {isEditing ? (
        <Button mode="text" icon="trash-can-outline" textColor={theme.custom.expense} onPress={handleDelete}>
          Delete label
        </Button>
      ) : null}
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: { gap: 24 },
  preview: { alignItems: 'center', paddingVertical: 8 },
  section: { gap: 12 },
});
