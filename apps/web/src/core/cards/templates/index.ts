import {
  CARD_TEMPLATE_IDS,
  type CardFieldDefinition,
  type CardFieldInputType,
  type CardFieldKey,
  type CardTemplateDefinition,
  type CardTemplateId,
  type TemplateShapeElement,
  type TemplateTextElement,
} from "../cardTypes";

const FONT_FAMILY = "Inter, system-ui, sans-serif";

function cardField(
  key: CardFieldKey,
  label: string,
  inputType: CardFieldInputType,
  placeholder: string,
  initialValue: string,
  extra: Partial<Pick<CardFieldDefinition, "autocomplete" | "required">> = {},
): CardFieldDefinition {
  return { key, label, inputType, placeholder, initialValue, ...extra };
}

const COMMON_CARD_FIELDS: readonly CardFieldDefinition[] = [
  cardField("fullName", "Name", "text", "Alex Morgan", "Alex Morgan", {
    autocomplete: "name",
  }),
  cardField(
    "role",
    "Role or title",
    "text",
    "Creative Developer",
    "Creative Developer",
    { autocomplete: "organization-title" },
  ),
  cardField("email", "Email", "email", "alex@example.com", "alex@example.com", {
    autocomplete: "email",
  }),
  cardField("phone", "Phone", "tel", "+55 11 99999-0000", "+55 11 99999-0000", {
    autocomplete: "tel",
  }),
  cardField("website", "Website", "text", "example.com", "example.com", {
    autocomplete: "url",
  }),
];

function textElement(
  id: string,
  field: CardFieldKey,
  x: number,
  y: number,
  width: number,
  height: number,
  fontSize: number,
  fontWeight: number,
  color: string,
): TemplateTextElement {
  return {
    id,
    kind: "text",
    field,
    x,
    y,
    width,
    height,
    fontSize,
    fontFamily: FONT_FAMILY,
    fontWeight,
    color,
    align: "left",
  };
}

function accentElement(fill: string): TemplateShapeElement {
  return {
    id: "accent",
    kind: "shape",
    shape: "rectangle",
    x: 0,
    y: 0,
    width: 3,
    height: 50,
    fill,
  };
}

const simpleTemplate: CardTemplateDefinition = {
  id: "simple",
  name: "Simple",
  description: "A clean, text-first business card.",
  background: "#fbfaf7",
  fields: COMMON_CARD_FIELDS,
  layout: [
    accentElement("#245c57"),
    textElement("fullName", "fullName", 9, 8, 73, 8, 17, 700, "#172522"),
    textElement("role", "role", 9, 17, 73, 5, 9, 500, "#245c57"),
    textElement("email", "email", 9, 29, 73, 4, 7, 400, "#424a46"),
    textElement("phone", "phone", 9, 35, 73, 4, 7, 400, "#424a46"),
    textElement("website", "website", 9, 41, 73, 4, 7, 500, "#245c57"),
  ],
};

const qrCodeTemplate: CardTemplateDefinition = {
  id: "qr-code",
  name: "QR Code",
  description: "A contact card with a QR code linking to your chosen URL.",
  background: "#101c2b",
  fields: [
    ...COMMON_CARD_FIELDS,
    cardField(
      "qrUrl",
      "QR code destination",
      "url",
      "https://example.com",
      "https://example.com",
      { required: true, autocomplete: "url" },
    ),
  ],
  layout: [
    accentElement("#d7b779"),
    textElement("fullName", "fullName", 8, 8, 51, 8, 15, 700, "#ffffff"),
    textElement("role", "role", 8, 17, 51, 5, 8, 500, "#d7b779"),
    textElement("email", "email", 8, 28, 51, 4, 6.5, 400, "#e4e8ed"),
    textElement("phone", "phone", 8, 34, 51, 4, 6.5, 400, "#e4e8ed"),
    textElement("website", "website", 8, 40, 51, 4, 6.5, 500, "#d7b779"),
    {
      id: "qr",
      kind: "qr-code",
      field: "qrUrl",
      x: 64,
      y: 12,
      width: 18,
      height: 18,
    },
  ],
};

export const CARD_TEMPLATES: readonly CardTemplateDefinition[] = [
  simpleTemplate,
  qrCodeTemplate,
];

export function isCardTemplateId(value: unknown): value is CardTemplateId {
  return CARD_TEMPLATE_IDS.some((id) => id === value);
}

export function getCardTemplate(
  templateId: CardTemplateId,
): CardTemplateDefinition {
  const template = CARD_TEMPLATES.find((item) => item.id === templateId);

  if (!template) {
    throw new Error(`Unknown card template: ${String(templateId)}`);
  }

  return template;
}
