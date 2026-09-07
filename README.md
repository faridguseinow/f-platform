# Freedom Platform marketing site

## I18N

Azərbaycanca mətnlər kök HTML fayllarında saxlanılır. Rus və ingilis tərcümələri `i18n/translations.mjs` faylındadır.

Mətn və ya səhifə dəyişdikdən sonra statik `/az/`, `/ru/` və `/en/` versiyalarını, həmçinin `sitemap.xml` faylını yeniləyin:

```bash
node tools/build-i18n.mjs
```

Generator bütün lokal keçidləri cari dildə saxlayır və hər səhifəyə `canonical`, `hreflang` və `x-default` teqlərini əlavə edir.
