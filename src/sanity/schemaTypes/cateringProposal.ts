// src/sanity/schemaTypes/cateringProposal.ts
import { defineField, defineType } from "sanity";

export const cateringProposalType = defineType({
  name: "cateringProposal",
  title: "Catering Proposal",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    }),
  ],
});
