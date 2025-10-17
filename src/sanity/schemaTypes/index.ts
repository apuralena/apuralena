// src/sanity/schemaTypes/index.ts
import type { SchemaTypeDefinition } from "sanity";
import { cateringProposalType } from "./cateringProposal";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [cateringProposalType],
};
