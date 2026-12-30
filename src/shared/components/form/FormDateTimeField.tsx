import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

import { DateTimeButtons } from '@/shared/components/inputs/DateTimeButtons';

interface FormDateTimeFieldProps<TValues extends FieldValues> {
  control: Control<TValues>;
  name: Path<TValues>;
}

export const FormDateTimeField = <TValues extends FieldValues>({ control, name }: FormDateTimeFieldProps<TValues>) => {
  const { field } = useController({ control, name });
  return <DateTimeButtons value={field.value as Date} onChange={field.onChange} />;
};
