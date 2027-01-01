export function greeting(name: string, hour: number): string {
  if (hour < 12) {
    return `Good morning, ${name}.`;
  }
  if (hour < 18) {
    return `Good afternoon, ${name}.`;
  }
  return hour < 22 ? `Good evening, ${name}.` : `Good night, ${name}.`;
}
