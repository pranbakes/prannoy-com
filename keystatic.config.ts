import { config, fields, collection, singleton } from "@keystatic/core";

const tags = () =>
  fields.array(fields.text({ label: "Tag" }), {
    label: "Tags",
    itemLabel: (props) => props.value || "Tag",
  });

/**
 * This file is imported by both server code and the browser-side Keystatic
 * app, so every value it needs must be a variable Next.js inlines
 * identically into both bundles — that means NEXT_PUBLIC_-prefixed. Two
 * bugs already came from getting this wrong: a plain process.env.VERCEL
 * check for storage.kind, and a plain KEYSTATIC_GITHUB_REPO for the repo
 * itself. Both silently resolved to undefined in the browser (Next.js only
 * inlines NEXT_PUBLIC_* client-side), so the server thought "github" while
 * the browser's GraphQL queries got null owner/name variables. Neither the
 * mode switch nor the repo name is sensitive, so both are fine to expose.
 */
const storage = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
  ? {
      kind: "github" as const,
      repo: process.env
        .NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}`,
    }
  : { kind: "local" as const };

export default config({
  storage,
  ui: {
    navigation: {
      Writing: ["essays", "poems"],
      Site: ["home", "projects", "drawings", "shelf", "about"],
    },
  },
  singletons: {
    home: singleton({
      label: "Home",
      path: "content/home/",
      schema: {
        greeting: fields.text({
          label: "Headline (h1)",
          description:
            "Says whose site this is, above the room. Also shows on shared links.",
        }),
        kicker: fields.text({
          label: "Line under the headline",
          description: "Says what the site holds.",
        }),
        openingPoem: fields.relationship({
          label: "Opening poem",
          description: "One stanza of this poem sits right under the room, labeled with the poem's title.",
          collection: "poems",
        }),
        openingStanza: fields.integer({
          label: "Which stanza",
          description: "1 for the first stanza, 2 for the second, and so on.",
          defaultValue: 1,
          validation: { isRequired: true, min: 1 },
        }),
        portrait: fields.image({
          label: "Portrait",
          description: "Cut to a terrazzo chip on the page. Keep the face near the top center.",
          directory: "public/images/home",
          publicPath: "/images/home/",
          validation: { isRequired: false },
        }),
        tagline: fields.text({
          label: "Intro",
          description: "The short paragraph beside the portrait.",
          multiline: true,
        }),
        statement: fields.text({
          label: "Statement",
          description: "Optional large line under the intro. Leave it blank to hide it.",
          multiline: true,
        }),
      },
    }),
    drawings: singleton({
      label: "Drawings",
      path: "content/drawings/",
      schema: {
        items: fields.array(
          fields.object({
            image: fields.image({
              label: "Image",
              directory: "public/images/drawings",
              publicPath: "/images/drawings/",
              validation: { isRequired: true },
            }),
            title: fields.text({ label: "Title", defaultValue: "Untitled" }),
            year: fields.integer({ label: "Year" }),
            medium: fields.text({
              label: "Medium",
              description: 'e.g. "Watercolor" or "Marker on a brown paper bag"',
            }),
            large: fields.checkbox({
              label: "Show large",
              description: "Large pieces stack in the first column. Two works best.",
              defaultValue: false,
            }),
            alt: fields.text({
              label: "Description for screen readers",
              multiline: true,
            }),
          }),
          {
            label: "Drawings",
            description:
              "The wall shows the newest year first, and this order within a year. The first one here also hangs in the frame on the homepage.",
            itemLabel: (props) =>
              [props.fields.title.value, props.fields.medium.value]
                .filter(Boolean)
                .join(", ") || "Drawing",
          }
        ),
      },
    }),
    shelf: singleton({
      label: "Shelf",
      path: "content/shelf/",
      schema: {
        asOf: fields.date({
          label: "Last updated",
          description: 'Shows as "Now reading (December 2026)" above the current book.',
          validation: { isRequired: true },
        }),
        nowReading: fields.object(
          {
            title: fields.text({ label: "Title" }),
            author: fields.text({ label: "Author" }),
            url: fields.url({
              label: "Link",
              description: "Where the title goes, such as its Goodreads page. Optional.",
              validation: { isRequired: false },
            }),
          },
          {
            label: "Now reading",
            description: "Leave the title blank to hide this.",
          }
        ),
        receipt: fields.object(
          {
            image: fields.image({
              label: "Photo",
              description:
                "Check that no card details show through from the printed side.",
              directory: "public/images/shelf",
              publicPath: "/images/shelf/",
              validation: { isRequired: false },
            }),
            place: fields.text({ label: "Where it was written" }),
            quote: fields.text({
              label: "Quote",
              description: "Shown large beside the photo, one line per row.",
              multiline: true,
            }),
            transcript: fields.text({
              label: "Full poem, for screen readers",
              multiline: true,
            }),
          },
          { label: "Receipt poem" }
        ),
        books: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            author: fields.text({ label: "Author" }),
            url: fields.url({
              label: "Link",
              description: "Where the title goes, such as its Goodreads page. Optional.",
              validation: { isRequired: false },
            }),
          }),
          {
            label: "Books I love",
            itemLabel: (props) => props.fields.title.value || "Book",
          }
        ),
        mentors: fields.array(
          fields.object({
            name: fields.text({ label: "Name" }),
            role: fields.text({ label: "Role" }),
          }),
          {
            label: "Creative mentors",
            itemLabel: (props) => props.fields.name.value || "Mentor",
          }
        ),
        playlist: fields.object(
          {
            label: fields.text({
              label: "When",
              description: 'Shows under "Now playing", e.g. "September to December 2026".',
            }),
            url: fields.url({
              label: "Spotify playlist",
              description: "Must be public. Paste the share link.",
              validation: { isRequired: false },
            }),
          },
          { label: "Now playing" }
        ),
      },
    }),
    about: singleton({
      label: "Editor bio",
      path: "content/about/",
      schema: {
        forEditors: fields.text({
          label: "For editors",
          description:
            "Third-person bio at the bottom of the Poems page, meant to be copied for submissions. Keep it plain.",
          multiline: true,
        }),
      },
    }),
  },
  collections: {
    essays: collection({
      label: "Essays",
      slugField: "title",
      path: "content/essays/*/",
      format: { contentField: "body" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        date: fields.date({ label: "Date", defaultValue: { kind: "today" }, validation: { isRequired: true } }),
        dek: fields.text({
          label: "Dek",
          description: "One-sentence summary shown in the essays index.",
          multiline: true,
        }),
        featured: fields.checkbox({
          label: "Featured on homepage",
          description:
            'List this essay under "Essays" on the homepage. Everything else still appears on /essays.',
          defaultValue: false,
        }),
        tags: tags(),
        thumbnail: fields.image({
          label: "Thumbnail",
          description: "Not shown on the site right now.",
          directory: "public/images/essays",
          publicPath: "/images/essays/",
        }),
        ogImage: fields.image({
          label: "Share image",
          description:
            "Optional. Leave it empty and the site draws one from the title, 1200 x 630.",
          directory: "public/images/essays",
          publicPath: "/images/essays/",
        }),
        body: fields.document({
          label: "Body",
          formatting: {
            inlineMarks: true,
            listTypes: true,
            headingLevels: [2, 3],
            blockTypes: { blockquote: true },
          },
          links: true,
          dividers: true,
          tables: true,
          images: {
            directory: "public/images/essays",
            publicPath: "/images/essays/",
          },
        }),
        annotations: fields.array(
          fields.object({
            anchorId: fields.text({
              label: "Anchor ID",
              description:
                'Matches the URL fragment of an in-body link (e.g. highlight text in the body and link it to "#cite-1", then put "cite-1" here). Leave blank for a "see also" pointer — filling this in is what makes this a "note".',
            }),
            text: fields.text({ label: "Text", multiline: true }),
          }),
          {
            label: "Annotations",
            itemLabel: (props) => props.fields.text.value || "Annotation",
          }
        ),
      },
    }),
    poems: collection({
      label: "Poems",
      slugField: "title",
      path: "content/poems/*/",
      format: { contentField: "body" },
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        date: fields.date({ label: "Date", defaultValue: { kind: "today" }, validation: { isRequired: true } }),
        tags: tags(),
        body: fields.document({
          label: "Body",
          description:
            "Each stanza is its own paragraph (Enter between stanzas). Within a stanza, use Shift+Enter for line breaks — those are authorial and preserved exactly, including leading spaces. Bold/italic are the only formatting available; kept deliberately plain otherwise.",
          formatting: {
            inlineMarks: { bold: true, italic: true },
            softBreaks: true,
          },
        }),
        provenance: fields.object(
          {
            journal: fields.text({ label: "Journal" }),
            year: fields.text({ label: "Year" }),
            url: fields.url({
              label: "URL",
              description:
                "Where the poem first appeared. If it can't be read online, link to the page that sells the issue.",
              validation: { isRequired: false },
            }),
          },
          {
            label: "Provenance",
            description: "Optional. Leave journal blank to omit.",
          }
        ),
      },
    }),
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*/",
      columns: ["title", "status"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        column: fields.select({
          label: "Homepage column",
          options: [
            { label: "Work", value: "work" },
            { label: "Play", value: "self" },
          ],
          defaultValue: "self",
        }),
        order: fields.integer({
          label: "Order",
          description: "Lower numbers come first within the column.",
          defaultValue: 10,
        }),
        note: fields.text({
          label: "Note",
          description: 'The small line under the title, e.g. "Founded 2020, acquired 2022".',
        }),
        description: fields.text({ label: "Description", multiline: true }),
        status: fields.select({
          label: "Status",
          options: [
            { label: "live", value: "live" },
            { label: "in progress", value: "in-progress" },
            { label: "acquired", value: "acquired" },
            { label: "archived (hidden)", value: "archived" },
          ],
          defaultValue: "in-progress",
        }),
        tags: tags(),
        stack: fields.array(fields.text({ label: "Item" }), {
          label: "Stack",
          description: "Tech used. Separate from tags — this is not part of the shared taxonomy.",
          itemLabel: (props) => props.value || "Item",
        }),
        thumbnail: fields.image({
          label: "Thumbnail",
          directory: "public/images/projects",
          publicPath: "/images/projects/",
        }),
        // Plain text, not fields.url: that one rejects links within the site.
        url: fields.text({
          label: "Link",
          description: "A full address, or a page on this site such as /essays/my-essay.",
        }),
      },
    }),
  },
});
