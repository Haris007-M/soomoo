# soomoo — image prompts for Google Flow

Everything you need to generate the real soomoo photos and replace the Unsplash placeholders.

**How to use this in Flow**

1. Generate the two **model reference sheets** first (section 1). Pick the best image of each and save them as **ingredients** named `SOOMOO_HIM` and `SOOMOO_HER`.
2. Generate each **product flat-lay** (section 3) and save the good ones as ingredients too (e.g. `COAT_CAMEL`).
3. For every on-model shot, add the model ingredient **and** the product ingredient, then paste the prompt. This keeps the same faces and the same garments in every photo.
4. Always add the **style block** (section 2) to the end of a prompt. It keeps all images looking like one brand.
5. Export at the size listed next to each prompt. Name files exactly as listed so I can drop them straight into the site.

When you have images, put them in `public/images/` using the file names below and tell me. I'll switch the site from Unsplash to your images.

---

## 1. The soomoo models (fixed for the brand)

Use these exact descriptions every time. Do not change age, hair or face details between prompts.

### Him — `SOOMOO_HIM`

> A 24-year-old man, slim athletic build, 185 cm tall. Light olive skin, short dark brown hair with a soft natural side part, light stubble, dark brown eyes, straight eyebrows, defined jaw, calm confident expression, no tattoos, no jewellery. Natural, unretouched skin texture.

**Reference sheet prompt** (16:9, 2048×1152)

```
Character reference sheet of the same model shown 4 times side by side on a seamless warm off-white studio background (#F1EEE9): front view full body, three-quarter view full body, side profile full body, and a head-and-shoulders close-up. A 24-year-old man, slim athletic build, 185 cm tall, light olive skin, short dark brown hair with a soft natural side part, light stubble, dark brown eyes, straight eyebrows, defined jaw, calm confident expression, no tattoos, no jewellery. Wearing a plain fitted black crew-neck t-shirt, straight black trousers and white minimal sneakers. Even soft studio light, consistent face in all 4 views, fashion model casting photo, 85mm lens, sharp focus, natural skin texture.
```

### Her — `SOOMOO_HER`

> A 23-year-old woman, slim build, 175 cm tall. Warm light-medium skin, long dark brown hair worn in a low loose bun with a few face-framing strands, brown eyes, soft natural brows, minimal makeup, calm and quietly confident expression, small gold hoop earrings only. Natural, unretouched skin texture.

**Reference sheet prompt** (16:9, 2048×1152)

```
Character reference sheet of the same model shown 4 times side by side on a seamless warm off-white studio background (#F1EEE9): front view full body, three-quarter view full body, side profile full body, and a head-and-shoulders close-up. A 23-year-old woman, slim build, 175 cm tall, warm light-medium skin, long dark brown hair in a low loose bun with a few face-framing strands, brown eyes, soft natural brows, minimal makeup, calm quietly confident expression, small gold hoop earrings. Wearing a plain fitted black long-sleeve top, straight black trousers and white minimal sneakers. Even soft studio light, consistent face in all 4 views, fashion model casting photo, 85mm lens, sharp focus, natural skin texture.
```

### Both together — check consistency

```
SOOMOO_HIM and SOOMOO_HER standing side by side, full body, front view, on a seamless warm off-white studio background, both in plain black t-shirts and black trousers, relaxed natural pose, shoulders slightly turned toward each other.
```

---

## 2. Style block (add to the end of every prompt)

```
Minimal premium fashion e-commerce photography. Warm off-white and sand colour palette, soft diffused natural light from the left, gentle shadows, muted natural colours, no logos, no text, no watermark. Shot on a full-frame camera, 85mm lens, f/4, sharp focus on the garment, fine fabric texture visible, editorial and calm mood, consistent brand look.
```

**Never include:** visible brand logos, text on clothes, busy backgrounds, heavy filters, extra people.

---

## 3. Product flat-lays (no model) — save as ingredients

Square 1:1, 2048×2048, file `public/images/products/<slug>-flat.jpg`.

Template:

```
Product photo of a single [GARMENT] laid perfectly flat and neatly arranged on a seamless warm off-white background (#F1EEE9), shot from directly above, sleeves folded naturally, soft even shadow, centred, nothing else in frame. [STYLE BLOCK]
```

| Slug | Replace [GARMENT] with |
|---|---|
| camel-wool-overcoat | camel wool single-breasted men's overcoat, notch lapel, knee length, two flap pockets |
| ivory-overcoat | ivory wool men's overcoat, relaxed shoulder, hidden button placket, knee length |
| belted-wool-coat | camel wool women's wrap coat with self-tie belt and wide lapels, mid-calf length |
| long-line-coat | cocoa brown women's ankle-length wool coat, single button, clean straight line |
| city-trench | black double-breasted women's cotton trench coat with belt and storm flap |
| cloud-puffer-black | black matte quilted men's puffer jacket, hip length, funnel neck, two-way zip |
| cloud-puffer-ivory | ivory matte quilted women's cropped puffer jacket, boxy fit, high funnel neck |
| field-bomber | rust-orange satin bomber jacket, ribbed collar cuffs and hem, sleeve zip pocket |
| leather-moto | brown soft lambskin leather jacket, snap collar, zip pockets |
| heavy-hoodie-rust | rust brown heavyweight boxy hoodie, deep double-layer hood, kangaroo pocket, no print |
| everyday-hoodie-grey | heather grey regular-fit hoodie, flat drawcords, ribbed hem, no print |
| soft-hoodie-lilac | soft lilac relaxed hoodie, dropped shoulders, ribbed cuffs, no print |

---

## 4. On-model product shots (shop + product pages)

Portrait 3:4, 1536×2048. Two images per product:

- `public/images/products/<slug>-1.jpg` — **front, full body, studio**
- `public/images/products/<slug>-2.jpg` — **three-quarter or back view, studio**
- (optional) `public/images/products/<slug>-3.jpg` — **close-up detail of fabric, collar or pocket**

**Front template**

```
[MODEL] wearing [PRODUCT INGREDIENT], [STYLING], full body, standing straight facing the camera, hands relaxed [POSE], centred on a seamless warm off-white studio background. [STYLE BLOCK]
```

**Second view template**

```
[MODEL] wearing [PRODUCT INGREDIENT], [STYLING], full body, three-quarter turn to the left, looking slightly away from the camera, one hand in pocket, seamless warm off-white studio background. [STYLE BLOCK]
```

**Detail template**

```
Close-up crop of [MODEL] wearing [PRODUCT INGREDIENT], focus on the [DETAIL], fabric texture clearly visible, shallow depth of field, warm off-white background. [STYLE BLOCK]
```

| Slug | [MODEL] | [STYLING] | [DETAIL] |
|---|---|---|---|
| camel-wool-overcoat | SOOMOO_HIM | coat open over a cream roll-neck sweater, black straight trousers, black leather shoes | notch lapel and button |
| ivory-overcoat | SOOMOO_HIM | coat buttoned, black roll-neck, black trousers, black boots | hidden placket and collar |
| belted-wool-coat | SOOMOO_HER | belt tied at the waist, black knit dress underneath, black ankle boots | tied belt and wide lapel |
| long-line-coat | SOOMOO_HER | coat closed, cream knit sweater, black wide trousers, black loafers | single button and fabric |
| city-trench | SOOMOO_HER | trench belted, white shirt, black trousers, black loafers | storm flap and belt buckle |
| cloud-puffer-black | SOOMOO_HIM | zipped halfway, grey hoodie underneath, black trousers, white sneakers | quilting and zip |
| cloud-puffer-ivory | SOOMOO_HER | zipped up, black leggings, white sneakers | funnel neck and quilting |
| field-bomber | SOOMOO_HIM | open over a white t-shirt, light grey trousers, white sneakers | ribbed collar and sleeve pocket |
| leather-moto | SOOMOO_HIM | open over a black t-shirt, black jeans, black boots | snap collar and leather grain |
| heavy-hoodie-rust | SOOMOO_HIM | hood down, grey sweatpants, white sneakers | hood and drawcord |
| everyday-hoodie-grey | SOOMOO_HIM | hood down, black trousers, white sneakers | ribbed cuff and hem |
| soft-hoodie-lilac | SOOMOO_HER | hood down, cream wide trousers, white sneakers | dropped shoulder seam |

**"Try the look" lineup** (home page): use the **front** shots above. Keep the camera height, distance and floor position identical for every product so the row lines up.

---

## 5. Hero images (one set per hero option)

File `public/images/hero/...`. Pick the set for the hero you choose (you only need that one).

### Option 1 — Editorial split · `hero-1.jpg` (3:4, 1536×2048)

```
SOOMOO_HER wearing the camel belted wool coat, belt tied, black ankle boots, standing in front of a pale stone wall, three-quarter body crop from mid-thigh up, looking slightly off camera, soft morning light from the left. [STYLE BLOCK]
```

### Option 2 — Typography · `hero-2.jpg` (3:4, 1536×2048)

```
SOOMOO_HIM wearing the camel wool overcoat open over a camel roll-neck, hands in coat pockets, standing centred, framed from the knees up, plain warm beige studio wall, soft frontal light, calm expression looking straight at the camera. [STYLE BLOCK]
```

### Option 3 — Full-bleed · `hero-3.jpg` (16:9, 2880×1620, plus a 9:16 1080×1920 mobile version `hero-3-mobile.jpg`)

```
Wide cinematic campaign photo: SOOMOO_HIM in the ivory overcoat and SOOMOO_HER in the ivory cropped puffer walking side by side through a quiet snowy birch forest, full body, small in frame on the right third, lots of calm empty space on the left for text, overcast soft light, muted whites and greys. [STYLE BLOCK]
```

### Option 4 — Him & Her · `hero-4-him.jpg` and `hero-4-her.jpg` (3:4, 1536×2048 each)

```
SOOMOO_HIM wearing the camel wool overcoat over a cream roll-neck, full body, standing relaxed, warm off-white studio background, soft light from the left. [STYLE BLOCK]
```

```
SOOMOO_HER wearing the camel belted wool coat, belt tied, full body, standing relaxed, warm off-white studio background, soft light from the left (same light and camera height as the previous image). [STYLE BLOCK]
```

### Option 5 — Try the look · uses the five **front** product shots from section 4

(heavy-hoodie-rust, belted-wool-coat, camel-wool-overcoat, cloud-puffer-ivory, leather-moto)

---

## 6. Category banners · `public/images/categories/<name>.jpg` (4:5, 1600×2000)

```
COATS: SOOMOO_HER in the cocoa long line coat and SOOMOO_HIM in the camel overcoat standing back to back, full body, warm off-white studio. [STYLE BLOCK]
```

```
JACKETS: SOOMOO_HIM in the black quilted puffer, zipped up, hands in pockets, full body, standing on a concrete floor against a light grey wall. [STYLE BLOCK]
```

```
HOODIES: SOOMOO_HIM in the rust heavyweight hoodie with the hood up, head slightly lowered, framed from the waist up, dark charcoal studio background for contrast. [STYLE BLOCK]
```

---

## 7. Lookbook · `public/images/lookbook/look-01.jpg` … `look-09.jpg` (3:4, 1536×2048)

1. `SOOMOO_HER in the ivory cropped puffer standing in fresh snow between bare birch trees, full body, overcast light.`
2. `SOOMOO_HIM in the camel overcoat leaning on a pale concrete wall in the city at golden hour, three-quarter body.`
3. `SOOMOO_HER in the cocoa long line coat walking across an empty stone plaza, motion in the coat hem, full body.`
4. `SOOMOO_HIM in the rust heavyweight hoodie sitting on concrete stairs, hood up, looking down, moody soft light.`
5. `SOOMOO_HER in the black trench coat on a rainy city street at dusk holding a clear umbrella, reflections on wet ground.`
6. `SOOMOO_HIM in the black puffer standing under a white flowering tree in early spring, half body.`
7. `SOOMOO_HIM and SOOMOO_HER together, him in the ivory overcoat, her in the camel belted coat, walking toward the camera on a quiet city street, full body.`
8. `SOOMOO_HER in the lilac soft hoodie sitting on a windowsill with soft daylight, relaxed, half body.`
9. `SOOMOO_HIM in the ivory overcoat walking down a long empty corridor with tall windows, full body from behind and slightly side-on.`

Add the style block to each.

---

## 8. About page · `public/images/about/him.jpg` and `her.jpg` (4:5, 1600×2000)

```
Candid behind-the-scenes portrait of SOOMOO_HIM in the camel overcoat adjusting his collar in a bright minimal studio, natural smile, half body. [STYLE BLOCK]
```

```
Candid behind-the-scenes portrait of SOOMOO_HER in the camel belted coat laughing softly while tying the belt, bright minimal studio, half body. [STYLE BLOCK]
```

---

## Checklist

- [ ] Model reference sheets (him, her) saved as ingredients
- [ ] 12 product flat-lays
- [ ] 24 on-model product shots (front + second view)
- [ ] Hero images for the option you chose
- [ ] 3 category banners
- [ ] 9 lookbook images
- [ ] 2 about images
