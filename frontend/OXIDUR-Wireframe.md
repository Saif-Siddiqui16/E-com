# 🖼️ OXIDUR — Complete Website Wireframe
> ASCII wireframe for all pages | Visual layout reference for developers & designers

---

## 📐 WIREFRAME LEGEND

```
┌─────┐  = Container / Box / Card
│     │  = Content area
█████  = Image / Visual block
[   ] = Button / Clickable element
< >   = Input field
⬛    = Icon placeholder
▓▓▓  = Background / filled area
───  = Divider / separator
···  = Dotted / optional area
===  = Active / highlighted / selected state
```

---
---

# 📄 PAGE 1 — HOMEPAGE

---

## 🔷 1.1 — NAVIGATION BAR

```
┌────────────────────────────────────────────────────────────────────┐
│                                                                      │
│   🔵 OXIDUR®          Inicio   Producto   Ofertas   Contacto        │
│    [logo]                                                  [🛒 (2)] │
│                                                                      │
└────────────────────────────────────────────────────────────────────┘
```

```
Notes:
 - Logo: Left
 - Nav links: Center
 - Cart icon with item count badge: Right
 - STICKY → stays fixed at top on scroll
 - Mobile: Hamburger menu (☰) + cart icon
```

---

## 🔷 1.2 — HERO SECTION

```
┌────────────────────────────────────────────────────────────────────┐
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│▓▓▓                                          ████████████████████▓▓▓│
│▓▓▓   PINTÁ DIRECTAMENTE                     ████████████████████▓▓▓│
│▓▓▓   SOBRE EL ÓXIDO                         ████  OXIDUR CAN   ████▓▓▓│
│▓▓▓   SIN LIJAR                              ████ (AI product   ████▓▓▓│
│▓▓▓                                          ████   render)     ████▓▓▓│
│▓▓▓   Esmalte de base acuosa para metales    ████████████████████▓▓▓│
│▓▓▓   oxidados. Fácil, rápido y duradero.    ████████████████████▓▓▓│
│▓▓▓                                                              ▓▓▓│
│▓▓▓   [🛒 COMPRÁ AHORA]    [Ver Oferta →]                       ▓▓▓│
│▓▓▓                                                              ▓▓▓│
│▓▓▓   🚚 Envío en 24hs · Buenos Aires / GBA                     ▓▓▓│
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
└────────────────────────────────────────────────────────────────────┘
```

```
Notes:
 - Background: Dark rusted metal texture (AI generated image)
 - Left side: Big bold headline + subtitle + 2 buttons
 - Right side: OXIDUR can 3D render (AI generated)
 - Primary CTA Button: Orange/amber color (#E07B2A)
 - Secondary Button: Outlined/ghost style
 - Bottom: Small trust badge row
```

---

## 🔷 1.3 — TRUST BAR (Immediately Below Hero)

```
┌────────────────────────────────────────────────────────────────────┐
│                                                                      │
│   ⚡ Envío en 24hs    │   💳 Hasta 12 cuotas    │   🔄 Garantía   │
│   Buenos Aires / GBA  │   sin interés (MP)       │   30 días       │
│                                                                      │
└────────────────────────────────────────────────────────────────────┘
```

```
Notes:
 - 3 equal columns
 - Light gray background (#F4F4F4)
 - Icon + bold text + subtext
 - Vertical separators between columns
```

---

## 🔷 1.4 — PRODUCT HIGHLIGHT SECTION

```
┌────────────────────────────────────────────────────────────────────┐
│                    ⭐ PRODUCTO PRINCIPAL ⭐                          │
│                                                                      │
│   ┌───────────────────────┐      ┌───────────────────────────────┐ │
│   │                       │      │                               │ │
│   │   ████████████████  │      │  OXIDUR® Esmalte              │ │
│   │   ████ MAIN IMG  ████  │      │  Antioxidante                 │ │
│   │   ████████████████  │      │                               │ │
│   │                       │      │  ~~$2.400~~  💥 $1.800       │ │
│   │   [◄]  thumbnails [►] │      │  Ahorrás $600 (25% OFF)      │ │
│   │   ┌───┐ ┌───┐ ┌───┐  │      │                               │ │
│   │   │img│ │img│ │img│  │      │  Tamaño:                      │ │
│   │   └───┘ └───┘ └───┘  │      │  [=== 1 Litro ===] [4 Litros] │ │
│   │                       │      │                               │ │
│   └───────────────────────┘      │  Color:                       │ │
│                                   │  [⬛ Negro ✓] [⬜ Gris]       │ │
│                                   │  [⬜ Blanco]  [⬜ Marrón]     │ │
│                                   │                               │ │
│                                   │  Cantidad:  [ − ] [ 1 ] [ + ] │ │
│                                   │                               │ │
│                                   │  [🛒 AGREGAR AL CARRITO]     │ │
│                                   │  [⚡ COMPRAR AHORA]          │ │
│                                   │                               │ │
│                                   │  ✅ Stock: 12 unidades disp. │ │
│                                   │  🚚 Llega mañana si comprás  │ │
│                                   │     antes de las 15:00 hs    │ │
│                                   └───────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

```
Notes:
 - Left: Image gallery with main image + thumbnail row + arrows
 - Right: Name, price (crossed out + discount), size tabs, color swatches,
          quantity controls, 2 CTAs, stock urgency badge
 - "Add to Cart" → opens cart sidebar
 - "Buy Now" → direct to checkout
```

---

## 🔷 1.5 — BENEFITS SECTION

```
┌────────────────────────────────────────────────────────────────────┐
│                  ¿POR QUÉ ELEGIR OXIDUR?                           │
│                                                                      │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  ┌───┐│
│  │                │  │                │  │                │  │   ││
│  │      🛡️        │  │      ⚡        │  │      ✋        │  │ 🌧️││
│  │                │  │                │  │                │  │   ││
│  │  Anticorrosivo │  │ Secado Rápido  │  │ Alta Adherencia│  │Res││
│  │                │  │                │  │                │  │llu││
│  │  Protege el    │  │  Listo al tac- │  │ Pega directo   │  │via││
│  │  metal a largo │  │  to en 2 horas │  │ sobre óxido    │  │   ││
│  │  plazo         │  │                │  │  sin lijar     │  │···││
│  └────────────────┘  └────────────────┘  └────────────────┘  └───┘│
└────────────────────────────────────────────────────────────────────┘
```

```
Notes:
 - 4 cards in a row (2x2 grid on mobile)
 - Big icon + bold title + 2-line description
 - White cards with subtle shadow
 - Hover: card lifts slightly (translateY -4px)
```

---

## 🔷 1.6 — BEFORE / AFTER SECTION ⭐ MOST CRITICAL

```
┌────────────────────────────────────────────────────────────────────┐
│                   MIRÁ LA TRANSFORMACIÓN                            │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                            │                                 │  │
│  │   ████████████████████   │  ████████████████████           │  │
│  │   ████                ████   │  ████                ████       │  │
│  │   ████  RUSTED GATE   ████   │  ████  PAINTED GATE  ████       │  │
│  │   ████  (AI image)    ████   │  ████  (AI image)    ████       │  │
│  │   ████████████████████   │  ████████████████████           │  │
│  │                            │                                 │  │
│  │   📸 ANTES                 │  ✅ DESPUÉS                    │  │
│  │   Óxido · Deteriorado      │  Protegido · Duradero          │  │
│  │                            │                                 │  │
│  └─────────────────── ◄═══► ────────────────────────────────────┘  │
│                     (drag slider)                                    │
│                                                                      │
│         "Sin lijar · Sin antióxido · Solo pintá directamente"       │
│                                                                      │
│                  [🛒 QUIERO ESTE RESULTADO]                        │
└────────────────────────────────────────────────────────────────────┘
```

```
Notes:
 - Interactive before/after image comparison slider (drag left-right)
 - Left half: Rusted iron gate (AI photo)
 - Right half: Same gate cleanly painted with OXIDUR
 - Text overlays: "ANTES" and "DESPUÉS"
 - Slider handle: Vertical bar with left/right arrows
 - Strong CTA button below the image
```

---

## 🔷 1.7 — OFFERS / BUNDLES SECTION

```
┌────────────────────────────────────────────────────────────────────┐
│   🔥 OFERTAS ESPECIALES — SOLO HOY                                  │
│                                                                      │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐  │
│  │  ⭐ MÁS POPULAR             │  │  💰 MEJOR VALOR             │  │
│  │                             │  │                             │  │
│  │  PACK 2×1                   │  │  PACK TRIPLE — 3 × 1L       │  │
│  │  Llevás 2 latas × 1L        │  │  Tres unidades de 1 litro   │  │
│  │                             │  │                             │  │
│  │  ~~$3.600~~                 │  │  ~~$5.400~~                 │  │
│  │  💥 $2.400                  │  │  💥 $3.500                  │  │
│  │                             │  │                             │  │
│  │  [APROVECHAR OFERTA →]      │  │  [APROVECHAR OFERTA →]      │  │
│  │                             │  │                             │  │
│  │  ⚠️ Solo quedan 8 unidades  │  │  ⚠️ Solo quedan 5 unidades  │  │
│  └─────────────────────────────┘  └─────────────────────────────┘  │
│                                                                      │
│   ⏰ La oferta vence en:   [ 03 ] : [ 24 ] : [ 59 ]  (countdown)   │
│                              hs      min      seg                    │
└────────────────────────────────────────────────────────────────────┘
```

```
Notes:
 - 2 bundle cards side by side
 - "Most Popular" badge on first card (orange ribbon)
 - Crossed-out original price + bold discounted price
 - Countdown timer for urgency (real JS timer)
 - Stock badge in red for scarcity
```

---

## 🔷 1.8 — HOW TO USE (Step-by-Step)

```
┌────────────────────────────────────────────────────────────────────┐
│                  ¿CÓMO SE USA OXIDUR?                              │
│                  Más fácil imposible.                               │
│                                                                      │
│   1️⃣                2️⃣               3️⃣               4️⃣         │
│  █████             █████            █████            █████         │
│  █ img █           █ img █          █ img █          █ img █       │
│  (clean            (open            (apply           (shiny        │
│   surface)          the can)         the brush)       result)      │
│                                                                      │
│  Limpiá el         Abrí el          Pintá            ¡Listo!       │
│  polvo suelto      envase           directo          Protegido      │
│                                     sobre el óxido   por años      │
└────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 1.9 — FINAL CTA BANNER

```
┌────────────────────────────────────────────────────────────────────┐
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│▓▓▓                                                              ▓▓▓│
│▓▓▓        ¿Seguís conviviendo con el óxido?                    ▓▓▓│
│▓▓▓        Solucionalo hoy mismo con OXIDUR.                    ▓▓▓│
│▓▓▓                                                              ▓▓▓│
│▓▓▓             [🛒 COMPRÁ AHORA CON ENVÍO GRATIS]             ▓▓▓│
│▓▓▓                                                              ▓▓▓│
│▓▓▓   🚚 Envío 24hs    💳 Cuotas sin interés    ✅ Garantía    ▓▓▓│
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
└────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 1.10 — FOOTER

```
┌────────────────────────────────────────────────────────────────────┐
│  🔵 OXIDUR®           Tienda           Legal            Contacto   │
│                                                                      │
│  "Esmalte de base     Inicio           Política envío   📧 Email   │
│   acuosa para         Producto         Devoluciones     📱 WhatsApp│
│   metales oxidados"   Ofertas          Privacidad                   │
│                       Contacto                                       │
│  ─────────────────────────────────────────────────────────────────  │
│       © 2026 OXIDUR® — Todos los derechos reservados               │
└────────────────────────────────────────────────────────────────────┘
```

---
---

# 📄 PAGE 2 — PRODUCT DETAIL PAGE

```
┌────────────────────────────────────────────────────────────────────┐
│  [NAV BAR — same as homepage]                                       │
├────────────────────────────────────────────────────────────────────┤
│  Inicio > Productos > OXIDUR Esmalte Antioxidante    (breadcrumb)   │
├────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌────────────────────────┐    ┌──────────────────────────────────┐ │
│  │                        │    │  OXIDUR® Esmalte Antioxidante    │ │
│  │  ██████████████████  │    │                                  │ │
│  │  ██  MAIN PRODUCT  ██  │    │  ⭐⭐⭐⭐⭐ 4.9 (48 reseñas)   │ │
│  │  ████  IMAGE  ██████  │    │                                  │ │
│  │  ██████████████████  │    │  Precio:                         │ │
│  │                        │    │  ~~$2.400~~   💥 $1.800         │ │
│  │  Thumbnails:           │    │  Ahorrás $600 — 25% OFF         │ │
│  │  ┌───┐ ┌───┐ ┌───┐   │    │                                  │ │
│  │  │ 1 │ │ 2 │ │ 3 │   │    │  ─────────────────────────────  │ │
│  │  └───┘ └───┘ └───┘   │    │  Tamaño:                         │ │
│  │  ┌───┐ ┌───┐ ┌──+┐   │    │  [=== 1 Litro ===]  [ 4 Litros ] │ │
│  │  │ 4 │ │ 5 │ │+3 │   │    │                                  │ │
│  │  └───┘ └───┘ └───┘   │    │  Color:                          │ │
│  └────────────────────────┘    │  [⬛ Negro ✓] [⬛ Gris]         │ │
│                                 │  [⬜ Blanco]  [🟫 Marrón]      │ │
│                                 │                                  │ │
│                                 │  Cantidad:  [ − ]  [ 1 ]  [ + ] │ │
│                                 │                                  │ │
│                                 │  [🛒 AGREGAR AL CARRITO]        │ │
│                                 │  [⚡ COMPRAR AHORA]             │ │
│                                 │                                  │ │
│                                 │  ✅ Stock disponible (12 u.)    │ │
│                                 │  🚚 Llega mañana si comprás     │ │
│                                 │     antes de las 15:00 hs       │ │
│                                 │  💳 Hasta 12 cuotas sin interés │ │
│                                 └──────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│  DESCRIPCIÓN                                                         │
│  ─────────────────────────────────────────────────────────────────  │
│  OXIDUR es un esmalte de base acuosa especialmente formulado para    │
│  pintar directamente sobre superficies metálicas oxidadas, sin       │
│  necesidad de lijar ni de aplicar antióxido previo...                │
│                                                                       │
│  USO RECOMENDADO EN:                                                  │
│   • Rejas y portones    • Muebles de jardín    • Cañerías            │
│   • Estructuras metálicas   • Balcones   • Maquinaria liviana        │
├─────────────────────────────────────────────────────────────────────┤
│  FICHA TÉCNICA                                                        │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │  Base               │ Acuosa (Water-based)                    │   │
│  │  Secado al tacto    │ 2 horas                                 │   │
│  │  Secado total       │ 24 horas                                │   │
│  │  Rendimiento        │ 10–12 m² por litro (2 manos)            │   │
│  │  Colores disp.      │ Negro, Gris, Blanco, Marrón             │   │
│  │  Presentación       │ 1 Litro / 4 Litros                      │   │
│  └───────────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────┤
│  RESEÑAS DE CLIENTES    ⭐⭐⭐⭐⭐   4.9 / 5   (48 reseñas)        │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │  👤 María L. — Buenos Aires    ⭐⭐⭐⭐⭐                      │   │
│  │  "Lo usé en el portón de casa, quedó perfectísimo. Sin lijar  │   │
│  │   nada, solo lo apliqué y listo. Lo recomiendo 100%."         │   │
│  ├───────────────────────────────────────────────────────────────┤   │
│  │  👤 Carlos M. — GBA            ⭐⭐⭐⭐⭐                      │   │
│  │  "Excelente producto. Ya no se ve ni rastro del óxido."        │   │
│  └───────────────────────────────────────────────────────────────┘   │
│  [Ver todas las reseñas ↓]                                            │
└─────────────────────────────────────────────────────────────────────┘
```

---
---

# 📄 PAGE 3 — CART SIDEBAR (Drawer)

```
[ Main page content blurred/darkened ]        ┌──────────────────────┐
                                              │ 🛒 TU CARRITO (2) ✕ │
                                              ├──────────────────────┤
                                              │                      │
                                              │  ┌────┐  OXIDUR      │
                                              │  │img │  1L · Negro  │
                                              │  └────┘  $1.800      │
                                              │         [-] [1] [+]  │
                                              │              🗑️ Quitar│
                                              │                      │
                                              │  ┌────┐  OXIDUR      │
                                              │  │img │  1L · Gris   │
                                              │  └────┘  $1.800      │
                                              │         [-] [1] [+]  │
                                              │              🗑️ Quitar│
                                              │                      │
                                              │  ──────────────────  │
                                              │  Subtotal:  $3.600   │
                                              │  Envío:     GRATIS ✅│
                                              │  ──────────────────  │
                                              │  TOTAL:     $3.600   │
                                              │                      │
                                              │  [⚡ FINALIZAR COMPRA]│
                                              │                      │
                                              │  [← Seguir comprando]│
                                              │                      │
                                              │ 💳 Hasta 12 cuotas   │
                                              │    sin interés       │
                                              └──────────────────────┘
```

---
---

# 📄 PAGE 4 — CHECKOUT PAGE

```
┌────────────────────────────────────────────────────────────────────┐
│  🔵 OXIDUR®                              🔒 Compra 100% segura     │
├────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Progreso:    ① Información ━━━ ② Envío ━━━ ③ Pago                │
│                                                                      │
│  ┌────────────────────────────────┐  ┌────────────────────────────┐ │
│  │                                │  │  RESUMEN DEL PEDIDO        │ │
│  │  INFORMACIÓN DE CONTACTO      │  │                            │ │
│  │  < Nombre >    < Apellido >    │  │  ┌────┐ OXIDUR 1L Negro    │ │
│  │  < Email >                     │  │  │img │ × 1  →  $1.800    │ │
│  │  < Teléfono / WhatsApp >       │  │  └────┘                   │ │
│  │                                │  │                            │ │
│  │  ─────────────────────────     │  │  ┌────┐ OXIDUR 1L Gris     │ │
│  │  DIRECCIÓN DE ENVÍO           │  │  │img │ × 1  →  $1.800    │ │
│  │                                │  │  └────┘                   │ │
│  │  < Calle y número >            │  │                            │ │
│  │  < Piso / Depto (opcional) >   │  │  ───────────────────────  │ │
│  │  < Ciudad >    < Provincia >   │  │  Subtotal:      $3.600    │ │
│  │  < Código Postal >             │  │  Envío:         GRATIS ✅  │ │
│  │                                │  │  ───────────────────────  │ │
│  │  ─────────────────────────     │  │  TOTAL:         $3.600    │ │
│  │  MÉTODO DE ENVÍO              │  │                            │ │
│  │                                │  │  💳 Cuotas disponibles:   │ │
│  │  (●) 🚚 Mercado Envíos        │  │  12 × $300 sin interés    │ │
│  │       Entrega 24/48 hs — GRATIS│  │                            │ │
│  │  ( ) 📦 OCA — Sucursal        │  └────────────────────────────┘ │
│  │       $350                     │                                  │
│  │  ( ) 📮 Correo Argentino       │                                  │
│  │       $280                     │                                  │
│  │                                │                                  │
│  │  [CONTINUAR AL PAGO →]         │                                  │
│  └────────────────────────────────┘                                  │
│                                                                      │
│  ════════════════ PASO 3: MÉTODO DE PAGO ════════════════════════   │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │              💳  MERCADO PAGO  (secure checkout)              │  │
│  │                                                              │  │
│  │  Elegí cómo pagar:                                          │  │
│  │  [💳 Tarjeta crédito/débito]  [🏦 Transferencia]  [💵 Cash]│  │
│  │                                                              │  │
│  │  < Número de tarjeta >               < Vencimiento >        │  │
│  │  < Nombre como figura en la tarjeta >   < CVV >             │  │
│  │                                                              │  │
│  │  Cuotas: [============ 12 cuotas de $300 ============ ▼]   │  │
│  │                                                              │  │
│  │            [🔒 PAGAR $3.600 AHORA]                          │  │
│  │                                                              │  │
│  │  🔒 Pago 100% seguro — Encriptado SSL                       │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────┘
```

---
---

# 📄 PAGE 5 — ORDER CONFIRMATION

```
┌────────────────────────────────────────────────────────────────────┐
│  🔵 OXIDUR®                                                         │
├────────────────────────────────────────────────────────────────────┤
│                                                                      │
│                       ✅                                            │
│                ¡Pedido confirmado!                                  │
│                                                                      │
│         Gracias, Juan. Tu pedido ya está en preparación.            │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  PEDIDO #1042                           Estado: ✅ Confirmado │  │
│  │  ─────────────────────────────────────────────────────────   │  │
│  │                                                              │  │
│  │  OXIDUR 1L Negro    × 1  ................... $1.800          │  │
│  │  OXIDUR 1L Gris     × 1  ................... $1.800          │  │
│  │  ─────────────────────────────────────────────────────────   │  │
│  │  Envío:                                      GRATIS          │  │
│  │  TOTAL PAGADO:                              $3.600           │  │
│  │                                                              │  │
│  │  📦 Enviar a:                                               │  │
│  │     Av. Corrientes 1234, CABA, CP 1043                      │  │
│  │                                                              │  │
│  │  🚚 Fecha estimada de entrega:                              │  │
│  │     Mañana, antes de las 20:00 hs                           │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  📧 Enviamos confirmación a:  juan@email.com                        │
│                                                                      │
│  [← Seguir comprando]         [📱 Consultar por WhatsApp]          │
└────────────────────────────────────────────────────────────────────┘
```

---
---

# 📄 PAGE 6 — ADMIN PANEL

---

## 🔷 6.1 — ADMIN LOGIN PAGE

```
┌────────────────────────────────────────────────────────────────────┐
│                                                                      │
│                    🔵 OXIDUR — Admin Panel                          │
│                                                                      │
│                ┌────────────────────────────────┐                   │
│                │                                │                   │
│                │   < admin@oxidur.com >         │                   │
│                │   < ••••••••••••••• >          │                   │
│                │                                │                   │
│                │   [🔒 INGRESAR AL PANEL]       │                   │
│                │                                │                   │
│                └────────────────────────────────┘                   │
│                                                                      │
│                    🔒 Acceso solo para administradores               │
└────────────────────────────────────────────────────────────────────┘
```

---

## 🔷 6.2 — ADMIN DASHBOARD

```
┌──────────────────┬─────────────────────────────────────────────────┐
│                  │                                                   │
│  🔵 OXIDUR       │   📊 PANEL DE CONTROL                           │
│  Admin           │                                                   │
│  ─────────────   │   ┌──────────┐ ┌──────────┐ ┌──────┐ ┌───────┐ │
│  📊 Dashboard    │   │ Pedidos  │ │ Ingresos │ │Stock │ │Pend.  │ │
│  📦 Productos    │   │ Hoy:  7  │ │ $12.600  │ │⚠️ 2  │ │Conf:3 │ │
│  🛒 Pedidos      │   │ Total: 42│ │ Esta sem.│ │bajo  │ │       │ │
│  👤 Clientes     │   └──────────┘ └──────────┘ └──────┘ └───────┘ │
│  ─────────────   │                                                   │
│  ⚙️ Configuración│   📋 ÚLTIMOS PEDIDOS                             │
│  🚪 Cerrar sesión│   ┌──────────────────────────────────────────┐  │
│                  │   │ #    │ Cliente   │ Total  │ Estado  │ Ver │  │
│                  │   ├──────┼───────────┼────────┼─────────┼─────┤  │
│                  │   │ 1042 │ Juan P.   │ $3.600 │ ⏳Pend  │ [→] │  │
│                  │   │ 1041 │ María L.  │ $1.800 │ 🚚Envía │ [→] │  │
│                  │   │ 1040 │ Carlos M. │ $5.400 │ ⏳Pend  │ [→] │  │
│                  │   │ 1039 │ Ana R.    │ $1.800 │ ✅Entr  │ [→] │  │
│                  │   └──────────────────────────────────────────┘  │
│                  │   [Ver todos los pedidos →]                       │
└──────────────────┴─────────────────────────────────────────────────┘
```

---

## 🔷 6.3 — ADMIN: LISTA DE PRODUCTOS

```
┌──────────────────┬─────────────────────────────────────────────────┐
│  [sidebar]       │   📦 PRODUCTOS                  [+ Agregar nuevo]│
│                  │                                                   │
│                  │   ┌──────────────────────────────────────────┐   │
│                  │   │ Foto │ Nombre         │ Precio │ Stock │⚙│   │
│                  │   ├──────┼────────────────┼────────┼───────┼──┤   │
│                  │   │[img] │ OXIDUR 1L Negro│ $1.800 │  12   │✏🗑│   │
│                  │   │[img] │ OXIDUR 4L Negro│ $5.200 │   5   │✏🗑│   │
│                  │   │[img] │ OXIDUR 1L Gris │ $1.800 │   8   │✏🗑│   │
│                  │   │[img] │ Pack 2×1       │ $2.400 │  15   │✏🗑│   │
│                  │   └──────────────────────────────────────────┘   │
└──────────────────┴─────────────────────────────────────────────────┘
```

---

## 🔷 6.4 — ADMIN: AGREGAR / EDITAR PRODUCTO

```
┌──────────────────┬─────────────────────────────────────────────────┐
│  [sidebar]       │  ✏️ EDITAR PRODUCTO              [💾 Guardar] [✕]│
│                  │                                                   │
│                  │  Nombre:                                          │
│                  │  < OXIDUR Esmalte Antioxidante 1L >              │
│                  │                                                   │
│                  │  Descripción:                                      │
│                  │  ┌────────────────────────────────────────────┐  │
│                  │  │  < Textarea — descripción larga del prod. > │  │
│                  │  └────────────────────────────────────────────┘  │
│                  │                                                   │
│                  │  Precio venta:    < $1.800 >                      │
│                  │  Precio original: < $2.400 >  (se mostrará tachado)│
│                  │                                                   │
│                  │  VARIANTES:                                        │
│                  │  ┌──────────────────────────────────────────┐    │
│                  │  │ Tamaño │ Color  │ Stock │ SKU       │ [+]│    │
│                  │  ├────────┼────────┼───────┼───────────┼────┤    │
│                  │  │ 1L     │ Negro  │  12   │OXD-1L-NEG │[🗑]│    │
│                  │  │ 4L     │ Negro  │   5   │OXD-4L-NEG │[🗑]│    │
│                  │  │ 1L     │ Gris   │   8   │OXD-1L-GRI │[🗑]│    │
│                  │  └──────────────────────────────────────────┘    │
│                  │                                                   │
│                  │  IMÁGENES:                                         │
│                  │  ┌─────┐ ┌─────┐ ┌─────┐ ┌──────────────────┐  │
│                  │  │img1 │ │img2 │ │img3 │ │  + Subir imagen  │  │
│                  │  └─────┘ └─────┘ └─────┘ └──────────────────┘  │
│                  │                                                   │
│                  │  [💾 GUARDAR CAMBIOS]        [Cancelar]          │
└──────────────────┴─────────────────────────────────────────────────┘
```

---

## 🔷 6.5 — ADMIN: LISTA DE PEDIDOS

```
┌──────────────────┬─────────────────────────────────────────────────┐
│  [sidebar]       │   🛒 PEDIDOS                                      │
│                  │                                                   │
│                  │   Filtrar por estado:                             │
│                  │   [Todos] [Pendiente] [Confirmado] [Enviado]      │
│                  │   [Entregado] [Cancelado]                         │
│                  │                                                   │
│                  │   ┌────────────────────────────────────────────┐ │
│                  │   │ #  │ Cliente  │ Fecha      │Total  │Estado │→│ │
│                  │   ├────┼──────────┼────────────┼───────┼───────┼─┤ │
│                  │   │1042│ Juan P.  │ 02/04/2026 │$3.600 │⏳Pend │→│ │
│                  │   │1041│ María L. │ 01/04/2026 │$1.800 │🚚Env  │→│ │
│                  │   │1040│ Carlos M.│ 01/04/2026 │$5.400 │⏳Pend │→│ │
│                  │   │1039│ Ana R.   │ 31/03/2026 │$1.800 │✅Entr │→│ │
│                  │   └────────────────────────────────────────────┘ │
└──────────────────┴─────────────────────────────────────────────────┘
```

---

## 🔷 6.6 — ADMIN: DETALLE DEL PEDIDO

```
┌──────────────────┬─────────────────────────────────────────────────┐
│  [sidebar]       │  📋 PEDIDO #1042                    [← Volver]  │
│                  │                                                   │
│                  │  ESTADO ACTUAL: ⏳ Pendiente de confirmación     │
│                  │                                                   │
│                  │  Cambiar estado:                                  │
│                  │  [✅ Confirmar] [📦 Marcar Enviado]               │
│                  │  [🏁 Entregado] [❌ Cancelar]                    │
│                  │                                                   │
│                  │  ─────────────────────────────────────────────   │
│                  │  👤 DATOS DEL CLIENTE                            │
│                  │  Nombre:     Juan Pérez                          │
│                  │  Email:      juan@email.com                      │
│                  │  Teléfono:   +54 11 9999-0000                    │
│                  │  Dirección:  Av. Corrientes 1234, CABA, 1043     │
│                  │                                                   │
│                  │  ─────────────────────────────────────────────   │
│                  │  📦 PRODUCTOS PEDIDOS                            │
│                  │  OXIDUR 1L Negro × 1  .............. $1.800     │
│                  │  OXIDUR 1L Gris  × 1  .............. $1.800     │
│                  │  ─────────────────────────────────              │
│                  │  Envío:               .............. GRATIS     │
│                  │  TOTAL PAGADO:        .............. $3.600     │
│                  │                                                   │
│                  │  💳 Pago: ✅ APROBADO — Mercado Pago             │
│                  │  ID Transacción: MP-PAY-12345                    │
│                  │                                                   │
│                  │  ─────────────────────────────────────────────   │
│                  │  🚚 DATOS DE ENVÍO                               │
│                  │  Courier:     [ OCA ▼ ] [ Correo ▼ ] [ MP ▼ ]   │
│                  │  Seguimiento: < XYZ123456 >                      │
│                  │  [💾 Guardar datos de envío]                     │
│                  │                                                   │
│                  │  ─────────────────────────────────────────────   │
│                  │  📅 HISTORIAL DEL PEDIDO                         │
│                  │  02/04 14:00 — Pedido recibido (Pendiente)       │
│                  │  02/04 14:06 — Pago confirmado por Mercado Pago  │
└──────────────────┴─────────────────────────────────────────────────┘
```

---
---

# 📱 PAGE 7 — MOBILE LAYOUTS

---

## Mobile: Navbar

```
┌──────────────────────────────┐
│  🔵 OXIDUR®       [☰]  [🛒] │
└──────────────────────────────┘
```

---

## Mobile: Hero Section

```
┌──────────────────────────────┐
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│▓▓   ████████████████████  ▓▓│
│▓▓   ████  OXIDUR CAN  ████  ▓▓│
│▓▓   ████  (AI Render) ████  ▓▓│
│▓▓   ████████████████████  ▓▓│
│▓▓                          ▓▓│
│▓▓   PINTÁ SOBRE            ▓▓│
│▓▓   EL ÓXIDO               ▓▓│
│▓▓   SIN LIJAR              ▓▓│
│▓▓                          ▓▓│
│▓▓   [🛒 COMPRÁ AHORA]     ▓▓│
│▓▓                          ▓▓│
│▓▓   🚚 Envío 24hs · BA     ▓▓│
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
└──────────────────────────────┘
```

---

## Mobile: Benefits (2 × 2 Grid)

```
┌──────────────────────────────┐
│  ┌────────────┐ ┌──────────┐ │
│  │    🛡️      │ │    ⚡    │ │
│  │Anticorrosiv│ │Sec.Rápido│ │
│  └────────────┘ └──────────┘ │
│  ┌────────────┐ ┌──────────┐ │
│  │    ✋      │ │   🌧️    │ │
│  │Alta Adheren│ │Resist.   │ │
│  │            │ │lluvia    │ │
│  └────────────┘ └──────────┘ │
└──────────────────────────────┘
```

---

## Mobile: Before/After (Full Width)

```
┌──────────────────────────────┐
│  MIRÁ LA TRANSFORMACIÓN      │
│  ┌────────────┬────────────┐ │
│  │ ████████  │ ████████  │ │
│  │ (rusted)  │ (painted) │ │
│  │           │           │ │
│  │  ANTES    │  DESPUÉS  │ │
│  └───────────◄►───────────┘ │
│           (drag slider)      │
│  [🛒 QUIERO ESTE RESULTADO] │
└──────────────────────────────┘
```

---

## Mobile: Sticky Bottom Bar ⭐ CRITICAL FOR CONVERSION

```
┌──────────────────────────────┐
│                              │
│   (page scrolls normally)    │
│                              │
├──────────────────────────────┤
│  💥 $1.800  [🛒 COMPRÁ YA]  │
└──────────────────────────────┘
```

> **IMPORTANT** — This sticky bar must ALWAYS be visible at the bottom of the screen on mobile while the user scrolls. It's the #1 conversion tool on mobile.

---
---

# 👤 PAGE 8 — USER DASHBOARD (Customer Portal)

---

## 🔷 8.1 — USER DASHBOARD: OVERVIEW

```
┌──────────────────┬─────────────────────────────────────────────────┐
│                  │                                                   │
│  👤 MY ACCOUNT   │   👋 Welcome back, Juan!                         │
│  ─────────────   │                                                   │
│  📊 Overview     │   [📦 Track your recent order: #1042 🚚]         │
│  📦 My Orders    │                                                   │
│  💳 Payments     │   │ Active Orders │ │ Saved Addresses          │ │
│  👤 Profile      │   │ 1             │ │ 1 Default Address        │ │
│  ─────────────   │   └───────────────┘ └──────────────────────────┘ │
│  🚪 Logout       │
│                  │                                                   │
│                  │   📋 RECENT ORDERS                                │
│                  │   ┌──────────────────────────────────────────┐   │
│                  │   │ Order # │ Date       │ Total   │ Status  │   │
│                  │   ├─────────┼────────────┼─────────┼─────────┤   │
│                  │   │ #1042   │ 08-04-2026 │ $99.00  │ 🚚 Shipped│ │
│                  │   └──────────────────────────────────────────┘   │
└──────────────────┴─────────────────────────────────────────────────┘
```

---

## 🔷 8.2 — USER DASHBOARD: MY ORDERS & TRACKING

```
┌──────────────────┬─────────────────────────────────────────────────┐
│  [sidebar]       │   📦 MY ORDERS                                    │
│                  │                                                   │
│                  │   ┌──────────────────────────────────────────┐   │
│                  │   │ #1042 — 08 April 2026                 [▼]│   │
│                  │   │ ──────────────────────────────────────── │   │
│                  │   │ 📦 1x OXIDUR 1L Black       Total: $99.00│   │
│                  │   │                                          │   │
│                  │   │ Status: 🚚 IN TRANSIT                    │   │
│                  │   │ [ Track Package ↗ ]  [ Reorder ↻ ]       │   │
│                  │   └──────────────────────────────────────────┘   │
│                  │                                                   │
│                  │   ┌──────────────────────────────────────────┐   │
│                  │   │ #1001 — 15 March 2026                 [▼]│   │
│                  │   │ ──────────────────────────────────────── │   │
│                  │   │ 📦 2x OXIDUR 1L Grey        Total: $180.00│  │
│                  │   │                                          │   │
│                  │   │ Status: ✅ DELIVERED                     │   │
│                  │   │                      [ Reorder ↻ ]       │   │
│                  │   └──────────────────────────────────────────┘   │
└──────────────────┴─────────────────────────────────────────────────┘
```

---

## 🔷 8.3 — USER DASHBOARD: PROFILE & ADDRESSES

```
┌──────────────────┬─────────────────────────────────────────────────┐
│  [sidebar]       │   📍 MY DETAILS & ADDRESSES                       │
│                  │                                                   │
│                  │   👤 Personal Info            [✎ Edit]          │
│                  │   Name: Juan Pérez                                │
│                  │   Email: juan@email.com                           │
│                  │   Phone: +54 11 9999-0000                         │
│                  │   ─────────────────────────────────────────────   │
│                  │   🏠 Main Shipping Address      [✎ Edit]          │
│                  │   Av. Corrientes 1234, CABA, CP 1043              │
│                  │   Argentina                                       │
│                  │                                                   │
│                  │   [ + Add New Address ]                           │
└──────────────────┴─────────────────────────────────────────────────┘
```

└──────────────────┴─────────────────────────────────────────────────┘
```

---

## 🔷 8.4 — USER DASHBOARD: PAYMENT METHODS

```
┌──────────────────┬─────────────────────────────────────────────────┐
│  [sidebar]       │   💳 SAVED PAYMENT METHODS                        │
│                  │                                                   │
│                  │   ┌──────────────────────────────────────────┐   │
│                  │   │ 💳 Visa ending in •••• 4242           [⭐]│   │
│                  │   │ Expires: 12/28                           │   │
│                  │   │ Name on card: Juan Pérez                 │   │
│                  │   │ [✎ Edit]                    [🗑 Remove] │   │
│                  │   └──────────────────────────────────────────┘   │
│                  │                                                   │
│                  │   ┌──────────────────────────────────────────┐   │
│                  │   │ 💳 Mastercard ending in •••• 5531         │   │
│                  │   │ Expires: 09/27                           │   │
│                  │   │ Name on card: Juan Pérez                 │   │
│                  │   │ [✎ Edit]                    [🗑 Remove] │   │
│                  │   └──────────────────────────────────────────┘   │
│                  │                                                   │
│                  │   [ + Add New Payment Method ]                    │
└──────────────────┴─────────────────────────────────────────────────┘
```

---
---

# 🔀 COMPLETE USER FLOW DIAGRAM

```
┌──────────────┐
│  User llega  │
│  al sitio    │
└──────┬───────┘
       │
       ▼
┌──────────────┐    No le interesa    ┌────────────────┐
│  HOMEPAGE    │ ──────────────────►  │  Sale del sitio│
│  (funnel)    │                      └────────────────┘
└──────┬───────┘
       │ Le interesa el producto
       ▼
┌──────────────┐
│  PRODUCT     │
│  PAGE        │
└──────┬───────┘
       │ Click "Add to Cart"
       ▼
┌──────────────┐
│  CART        │
│  (sidebar)   │
└──────┬───────┘
       │ Click "Finalizar compra"
       ▼
┌──────────────┐
│  CHECKOUT    │
│  (datos +    │
│   envío)     │
└──────┬───────┘
       │ Click "Pagar"
       ▼
┌──────────────┐
│  MERCADO     │
│  PAGO        │
│  (widget)    │
└──────┬───────┘
       │
  ┌────┴─────┐
  │          │
  ▼          ▼
✅ PAGO    ❌ PAGO
APROBADO   RECHAZADO
  │          │
  │          └──► Mensaje de error → Reintentar
  │
  ▼
┌──────────────┐
│  ORDER       │       Webhook HTTP POST from Mercado Pago
│  CONFIRMATION│  ◄──  → Backend crea order en DB
│  PAGE        │       → paymentStatus: "paid"
└──────────────┘       → orderStatus:  "pending"
                               │
                               ▼
                    ┌──────────────────────┐
                    │   ADMIN PANEL        │
                    │   Orders section     │
                    │   → Nuevo pedido     │
                    │     aparece aquí     │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Admin confirma       │
                    │ → PENDING            │
                    │ → CONFIRMED          │
                    │ → PROCESSING         │
                    │ → SHIPPED (+tracking)│
                    │ → DELIVERED ✅       │
                    └──────────────────────┘
```

---
---

# 🎨 DESIGN TOKENS (Quick Reference)

## Color Palette

```
┌─────────────────────────────────────────────────────────────────┐
│  Hero / Footer Background:   #1A1A1A  ████████  (dark charcoal) │
│  Primary CTA (buttons):      #E07B2A  ████████  (burnt orange)  │
│  CTA Hover:                  #C06820  ████████  (darker orange)  │
│  Text on dark bg:            #F5F5F5  ████████  (off-white)      │
│  Text on light bg:           #1A1A1A  ████████  (near black)     │
│  Sections background:        #F4F4F4  ████████  (light gray)     │
│  Card background:            #FFFFFF  ████████  (white)          │
│  Card border:                #E0E0E0  ████████  (light border)   │
│  Success / Stock OK:         #27AE60  ████████  (green)          │
│  Warning / Urgency:          #E74C3C  ████████  (red)            │
│  Price discount:             #E74C3C  ████████  (red)            │
└─────────────────────────────────────────────────────────────────┘
```

## Typography

```
Font Family:  'Outfit' (Google Fonts) — Import in <head>
              Fallback: 'Inter', sans-serif

H1 (Hero title):      56px  /  800 weight  /  #F5F5F5  /  uppercase
H2 (Section titles):  36px  /  700 weight  /  #1A1A1A
H3 (Card titles):     20px  /  600 weight  /  #1A1A1A
Body text:            16px  /  400 weight  /  #555555
Small / labels:       13px  /  400 weight  /  #888888
CTA Button text:      18px  /  700 weight  /  #FFFFFF
Price (main):         28px  /  800 weight  /  #E07B2A
Price (crossed out):  18px  /  400 weight  /  #999999  /  line-through
```

## Spacing & Radius

```
Section padding:     80px top/bottom  (40px mobile)
Container max-width: 1200px
Card border-radius:  12px
Button border-radius: 8px
Button padding:      16px 32px
```

---

*Wireframe v1.0 — OXIDUR E-Commerce Project — April 2, 2026*
