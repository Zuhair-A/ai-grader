export type ClaimRow = {
  name: string;
  value: string;
};

const formatClaimValue = (value: unknown): string => {
  if (Array.isArray(value)) {
    return value.join(", ");
  }

  if (value && typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value ?? "");
};

export const claimRows = (claims: Record<string, unknown> | undefined): ClaimRow[] =>
  Object.entries(claims ?? {})
    .map(([name, value]) => ({
      name,
      value: formatClaimValue(value)
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
