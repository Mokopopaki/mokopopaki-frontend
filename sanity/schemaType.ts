import { defineField, defineType } from "sanity"

const baseContent = [
    defineField({
        title: "Title",
        name: "title",
        type: "string"
    }),
    defineField({
        title: "Year",
        name: "year",
        type: "number"
    }),
    defineField({
        title: "Body",
        name: "body",
        type: "array",
        of: [{type: "block"}]
    }),
    defineField({
        title: "Link",
        name: "link",
        type: "url"
    })
]

export const pressType = defineType({
    title: "Press",
    name: "press",
    type: "document",
    fields: baseContent
})

export const exhibitionType = defineType({
    title: "Exhibitions",
    name: "exhibition",
    type: "document",
    fields: baseContent
})

export const publicationType = defineType({
    title: "Printed Matter",
    name: "printed-matter",
    type: "document",
    fields: baseContent
})