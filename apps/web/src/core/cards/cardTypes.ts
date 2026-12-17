export type CardFieldKey =
  "fullName" | "role" | "email" | "phone" | "website" | "qrUrl";

export type CardFieldInputType = "text" | "email" | "tel" | "url";

export const CARD_TEMPLATE_IDS = ["simple", "qr-code"] as const;

export type CardTemplateId = (typeof CARD_TEMPLATE_IDS)[number];

export const CARD_TEXT_ALIGNS = ["left", "center", "right"] as const;
export type CardTextAlign = (typeof CARD_TEXT_ALIGNS)[number];

export interface CardFieldDefinition {
  key: CardFieldKey;
  label: string;
  inputType: CardFieldInputType;
  placeholder: string;
  initialValue: string;
  required?: boolean;
  autocomplete?: string;
}

export type CardFields = Partial<Record<CardFieldKey, string>>;

export interface CardDocument {
  templateId: CardTemplateId;
  fields: CardFields;
}

interface PositionedElement {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TemplateTextElement extends PositionedElement {
  kind: "text";
  field: CardFieldKey;
  fontSize: number;
  fontFamily: string;
  fontWeight: number;
  color: string;
  align: CardTextAlign;
}

export interface TemplateShapeElement extends PositionedElement {
  kind: "shape";
  shape: "rectangle";
  fill: string;
}

export interface TemplateQrElement extends PositionedElement {
  kind: "qr-code";
  field: "qrUrl";
}

export type CardTemplateElement =
  TemplateTextElement | TemplateShapeElement | TemplateQrElement;

export interface CardTemplateDefinition {
  id: CardTemplateId;
  name: string;
  description: string;
  background: string;
  fields: readonly CardFieldDefinition[];
  layout: readonly CardTemplateElement[];
}

export interface RenderedTextElement extends PositionedElement {
  kind: "text";
  text: string;
  fontSize: number;
  fontFamily: string;
  fontWeight: number;
  color: string;
  align: CardTextAlign;
}

export interface RenderedShapeElement extends PositionedElement {
  kind: "shape";
  shape: "rectangle";
  fill: string;
}

export interface RenderedQrElement extends PositionedElement {
  kind: "qr-code";
  value: string;
}

export type CardRenderNode =
  RenderedTextElement | RenderedShapeElement | RenderedQrElement;

export interface CardRenderModel {
  width: 90;
  height: 50;
  unit: "mm";
  background: string;
  nodes: CardRenderNode[];
}

export function createCardDocument(
  template: CardTemplateDefinition,
  initialFields: CardFields = {},
): CardDocument {
  const fields: CardFields = {};

  for (const definition of template.fields) {
    fields[definition.key] = definition.initialValue;
  }

  return updateCardFields(
    template,
    {
      templateId: template.id,
      fields,
    },
    initialFields,
  );
}

export class UnsupportedCardFieldError extends Error {
  constructor(field: string, templateId: string) {
    super(`Field "${field}" is not supported by the "${templateId}" template.`);
    this.name = "UnsupportedCardFieldError";
  }
}

export function updateCardFields(
  template: CardTemplateDefinition,
  document: CardDocument,
  changes: CardFields,
): CardDocument {
  const allowedFields = new Set(template.fields.map((field) => field.key));

  for (const [field, value] of Object.entries(changes)) {
    if (!allowedFields.has(field as CardFieldKey)) {
      throw new UnsupportedCardFieldError(field, document.templateId);
    }

    if (typeof value !== "string") {
      throw new TypeError(`Card field "${field}" must be a string.`);
    }
  }

  return {
    templateId: document.templateId,
    fields: {
      ...document.fields,
      ...changes,
    },
  };
}
