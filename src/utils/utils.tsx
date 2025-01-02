
// Capitalize first letter of string
export function capitalizeFirstLetter(string: string | undefined) {
  if (!string) return ''; // Handle empty string
  return string.charAt(0).toUpperCase() + string.slice(1);
}