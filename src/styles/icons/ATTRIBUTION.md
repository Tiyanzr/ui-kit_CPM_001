# Attribution - Odoo UI Icons

Folder ini memuat font ikon `odoo_ui_icons` yang dipakai oleh UI kit ini.

- **Asal**: Odoo 18, `addons/web/static/lib/odoo_ui_icons` (v1.2)
- **Lisensi**: Apache License 2.0. Teks lengkap ada di [LICENSE-odoo_ui_icons.md](./LICENSE-odoo_ui_icons.md) dan wajib ikut bila folder ini didistribusikan.
- **Kredit pembuat glyph**:
  - IBM Carbon Design System icons - https://www.carbondesignsystem.com/guidelines/icons/library/ dan https://github.com/carbon-design-system/carbon-icons
  - Google Material Design icons - https://github.com/google/material-design-icons
  - Digabung oleh SRI memakai IcoMoon - https://icomoon.io/

## Isi

| Item | Keterangan |
|---|---|
| `fonts/odoo_ui_icons.woff2` | Font utama (modern, ukuran kecil) |
| `fonts/odoo_ui_icons.woff` | Fallback format lama |
| `_odoo-ui-icons.scss` | `@font-face` + base class `.oi` + 39 glyph `.oi-*` + aturan RTL |
| `LICENSE-odoo_ui_icons.md` | Apache License 2.0 (verbatim) |

## Cara pakai

```tsx
// Ikon shell/view khas Odoo
<i className="oi oi-view-kanban" aria-hidden="true" />

// Aksesibel: ikon dekoratif pakai aria-hidden, ikon bermakna pakai aria-label
<i className="oi oi-archive" role="img" aria-label="Arsipkan" />
```

Ikon lain (chevron umum, trash, add, dsb) tetap memakai ionicons dari `@ionic/react` supaya cakupan glyph tidak terbatas 39 ikon.

## Catatan lisensi

Font ikon Apache 2.0 ini **terpisah** dari file SCSS Odoo 18 yang dipakai sebagai referensi angka token. File SCSS Odoo (LGPL-3.0) **tidak** disalin ke repo ini, hanya `references/` yang di-ignore.
