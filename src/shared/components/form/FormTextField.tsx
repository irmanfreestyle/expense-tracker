import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput, type TextInputProps } from 'react-native-paper';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

type FormTextFieldProps<TValues extends FieldValues> = {
  control: Control<TValues>;
  name: Path<TValues>;
} & Omit<TextInputProps, 'value' | 'onChangeText' | 'onBlur' | 'error'>;

export const FormTextField = <TValues extends FieldValues>({
  control,
  name,
  ...inputProps
}: FormTextFieldProps<TValues>) => {
  const { field, fieldState } = useController({ control, name });
  const errorMessage = fieldState.error?.message;

  return (
    <View style={styles.container}>
      <TextInput
        mode="outlined"
        {...inputProps}
        value={(field.value as string | null | undefined) ?? ''}
        onChangeText={field.onChange}
        onBlur={field.onBlur}
        error={Boolean(errorMessage)}
      />
      {errorMessage ? (
        <HelperText type="error" visible>
          {errorMessage}
        </HelperText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%' },
});
