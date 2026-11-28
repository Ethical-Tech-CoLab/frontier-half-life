# CoLab fonts

Bebas Neue (400) and Space Mono (400, 700) are unmodified, self-hosted Latin
WOFF2 subsets from `@fontsource/bebas-neue@5.3.0` and
`@fontsource/space-mono@5.3.0`, as distributed by
[neocloud-supply-os at 96a6161](https://github.com/yorkerhodes3/neocloud-supply-os/tree/96a6161c6d2b5e70b86c354cf1f164e67d74fec2/docs/assets/fonts).

Space Mono italic (400, 700) are unmodified Latin WOFF2 subsets copied from the
lab website's same-origin font set, `public/fonts/` in
[Ethical-Tech-CoLab/website at ae3d37d](https://github.com/Ethical-Tech-CoLab/website/tree/ae3d37df1e661c03db4c9e1d04a7547eabcdb9c0/public/fonts)
(the design-system guide, open pull request #60). Their glyph coverage matches the
normal-style subsets above (225 code points).

All are licensed under the SIL Open Font License 1.1, not MIT or Apache-2.0:

- [Bebas Neue copyright and OFL](Bebas-Neue-OFL.txt): Copyright 2010 Dharma Type.
- [Space Mono copyright and OFL](Space-Mono-OFL.txt): Copyright 2016 The Space Mono Project Authors.

Notices are from the corresponding Google Fonts upstream families at
`5026800714d07231937d92eb4cceabf06e05d74e`. No font binaries were modified.
No external font services are called at runtime. The Latin subsets do not cover
all Unicode glyphs; system fallbacks remain for other characters.
