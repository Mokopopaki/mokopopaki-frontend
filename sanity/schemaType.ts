import { defineField, defineType } from "sanity"

const baseFields = [
    defineField({
        title: "Title",
        name: "title",
        type: "string",
    }),
    defineField({
        title: "Year",
        name: "year",
        type: "number"
    }),
    defineField({
        title: "City",
        name: "city",
        type: "string"
    })
]

export const pressType = defineType({
    title: "Press",
    name: "press",
    type: "document",
    fields: [
        defineField({
            title: "Press Update",
            name: "press_update",
            type: "array",
            of: [{type: "block"}]
        })
    ],
})

export const exhibitionType = defineType({
    title: "Exhibitions",
    name: "exhibition",
    type: "document",
    fields: [
        ...baseFields,
        defineField({
            title: "Artist(s)",
            name: "artists",
            type: "string",
        }),
        defineField({
            title: "Gallery",
            name: "gallery",
            type: "string"
        })
    ]
})

export const publicationType = defineType({
    title: "Printed Matter",
    name: "printed-matter",
    type: "document",
    fields: [
        ...baseFields,
        defineField({
            title: "Author(s)",
            name: "authors",
            type: "string"
        }),
        defineField({
            title: "Publisher",
            name: "publisher",
            type: "string"
        }),
        defineField({
            title: "Properties",
            name: "properties",
            type: "string"
        })
    ]
})