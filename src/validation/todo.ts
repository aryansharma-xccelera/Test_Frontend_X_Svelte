export function validateRequired(value: string, label: string): string {
  return value.trim() ? '' : `${label} is required.`;
}

export function validateTodoTitle(value: string): string {
  const requiredError = validateRequired(value, 'Todo title');

  if (requiredError) {
    return requiredError;
  }

  return value.trim().length > 120
    ? 'Todo title must be 120 characters or fewer.'
    : '';
}
