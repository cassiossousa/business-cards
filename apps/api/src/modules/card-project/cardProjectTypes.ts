import type { CardProject } from "./cardProjectRepository.js";

export const CARD_TEMPLATE_IDS = ["simple", "qr-code"] as const;

export type CardTemplateId = (typeof CARD_TEMPLATE_IDS)[number];

export type CardFieldKey =
  "fullName" | "role" | "email" | "phone" | "website" | "qrUrl";

export type CardProjectFields = Partial<Record<CardFieldKey, string>>;

export const CARD_TEMPLATE_FIELD_KEYS: Record<
  CardTemplateId,
  readonly CardFieldKey[]
> = {
  simple: ["fullName", "role", "email", "phone", "website"],
  "qr-code": ["fullName", "role", "email", "phone", "website", "qrUrl"],
};

export function isCardTemplateId(value: unknown): value is CardTemplateId {
  return value === "simple" || value === "qr-code";
}

export function createEmptyCardProjectFields(
  templateId: CardTemplateId,
): CardProjectFields {
  const fields: CardProjectFields = {};

  for (const key of CARD_TEMPLATE_FIELD_KEYS[templateId]) {
    fields[key] = "";
  }

  return fields;
}

export interface CardProjectRow {
  id: string;
  name: string;
  createdAt: string;
  templateId: string | null;
  fieldsJson: string | null;
}

export function mapCardProjectRow(row: CardProjectRow): CardProject {
  const templateId: CardTemplateId = isCardTemplateId(row.templateId)
    ? row.templateId
    : "simple";

  return {
    id: row.id,
    name: row.name,
    createdAt: row.createdAt,
    templateId,
    fields: parseCardProjectFields(row.fieldsJson, templateId),
  };
}

function parseCardProjectFields(
  json: string | null,
  templateId: CardTemplateId,
): CardProjectFields {
  const fields = createEmptyCardProjectFields(templateId);

  if (json === null) {
    return fields;
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(json);
  } catch {
    return fields;
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return fields;
  }

  for (const [key, value] of Object.entries(parsed)) {
    if (Object.hasOwn(fields, key) && typeof value === "string") {
      fields[key as keyof CardProjectFields] = value;
    }
  }

  return fields;
}
