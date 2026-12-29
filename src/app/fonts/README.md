# Local typography

These are compact WOFF2 subsets of the Google Fonts Latin files previously
delivered by Next.js. The original outlines, kerning and weight axes remain.
Each font has its SIL Open Font License in this directory.

| File | Source | Internal family | Weight |
| --- | --- | --- | --- |
| inter.woff2 | Inter | Intellion Text | 100–900 |
| sora.woff2 | Sora | Intellion Heading | 100–800 |
| ibmplexmono.woff2 | IBM Plex Mono Medium | Intellion Mono | 500 |

FontTools was used to subset the original files to printable ASCII, a
nonbreaking space and the symbols © · × – — ’ ‘ “ ” … . The modified fonts
have distinct internal family and PostScript names. CSS variables retain the
design system names. The browser falls back to system fonts for other text,
including names typed into the enquiry form.

When adding a language or new symbols, start from the original families,
expand the glyph selection and verify the new text on mobile. Keep the
license notices with the replacements.
