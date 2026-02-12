export function toInputDateValue(date: Date): string {
  const shifted = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return shifted.toISOString().slice(0, 10);
}

export function todayInputDateValue(): string {
  return toInputDateValue(new Date());
}

