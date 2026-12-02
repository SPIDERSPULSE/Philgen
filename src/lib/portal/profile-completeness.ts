export type ProfileCompletenessFields = {
  first_name?: string | null;
  last_name?: string | null;
  phone?: string | null;
  company?: string | null;
  address?: string | null;
};

const FIELDS: (keyof ProfileCompletenessFields)[] = [
  "first_name",
  "last_name",
  "phone",
  "company",
  "address",
];

function filled(value: string | null | undefined): boolean {
  return Boolean(value && String(value).trim().length > 0);
}

export function profileCompletenessPercent(
  profile: ProfileCompletenessFields | null | undefined,
): number {
  if (!profile) return 0;
  const done = FIELDS.filter((key) => filled(profile[key])).length;
  return Math.round((done / FIELDS.length) * 100);
}

export const PROFILE_COMPLETENESS_FIELDS = FIELDS;