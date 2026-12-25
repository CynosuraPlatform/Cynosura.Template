export type DateEditValue = Date | Date[] | null;

export function mapDateValue(value: DateEditValue | string | string[], convert: (date: Date) => Date = date => date): DateEditValue {
  const map = (item: Date | string) => item == null ? null : convert(new Date(item));
  if (Array.isArray(value)) {
    return value.some(item => item != null) ? [map(value[0]), map(value[1])] : null;
  }
  return map(value);
}
