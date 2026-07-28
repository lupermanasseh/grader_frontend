type ClassValue = string | false | null | undefined;

/** Joins conditional class names in the same style as shadcn's `cn` helper. */
export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(" ");
}
