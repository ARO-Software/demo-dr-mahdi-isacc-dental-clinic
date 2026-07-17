# عيادات دكتور مهدي اسحق لطب وجراحة الاسنان

**Dr. Mahdi Isacc & Dr. Haneen Saadeh — Dental Clinic**

| | |
|---|---|
| **Business** | عيادات دكتور مهدي اسحق لطب وجراحة الاسنان |
| **Category** | Dental clinic |
| **Pitch type** | `site` |
| **Locale** | `ar` — Arabic-first, full RTL |
| **Location** | مجمع صوفيا بلازا، الطابق الأول، طريق ياجوز 120، عمّان، الأردن |
| **Phone / WhatsApp** | +962 7 9970 2462 |
| **Build date** | 2026-07-17 |
| **Demo URL** | https://aro-software.github.io/demo-dr-mahdi-isacc-dental-clinic/ |

## About this demo

Static single-page demo site. No backend, no build step, no trackers, no cookie banners.

```
index.html · styles.css · main.js
assets/photo-1.jpg
assets/fonts/*.woff2
```

- **Art direction** pulled from the clinic's own reception: brushed-gold monoline mark,
  white marble, walnut slats. Arabic-first, full RTL.
- **Logotype** is generated (no logo file was supplied): inline SVG drawn as two strokes,
  one per doctor, meeting at the centre — the mark of the headline *«طبيبان، وخطة علاج
  واحدة واضحة»*. The right root is an implant, echoing their reception signage.
- **Service icons** are the same tooth path plus one distinguishing mark each, so the set
  reads as one drawing system.
- **Sections:** hero · about · services · interior · hours + map · contact.
- Every booking CTA links to `https://wa.me/962799702462`.
- Opening/closed status is computed live from `Asia/Amman` time (Friday closed).

## Fonts

Self-hosted in `assets/fonts/` — El Messiri (display) + IBM Plex Sans Arabic (body),
Arabic + Latin subsets only. Loading these from `fonts.googleapis.com` cost a third-party
CSS round trip that gated first paint (**FCP 3.5s → 1.8s, Lighthouse mobile perf 80 → 97**
after self-hosting). The page now makes **zero third-party requests**; the only external
links are the WhatsApp CTA, the Google Maps embed, and the ARO credit.

## Lighthouse (mobile, simulated)

| Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|
| 97 | 100 | 100 | 100 |

CLS 0 · TBT 0ms. Verified: no horizontal scroll at 375px, WCAG AA contrast throughout,
`prefers-reduced-motion` fully reveals content with animation disabled.

## Asset notes

`assets/photo-1.jpg` (clinic reception) is the **only** approved image. The clinic's
other public photos were intraoral clinical close-ups of identifiable patients and were
**rejected for patient privacy** — do not reintroduce them. No stock photos, no hotlinked
images: the page carries itself on typography, color, and SVG craft.

---

Demo by ARO Solutions · https://www.aro.solutions
