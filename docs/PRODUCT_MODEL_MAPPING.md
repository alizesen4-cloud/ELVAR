# ELVAR Product-to-Model Image Mapping

All paths below are relative to `images_elvar/` inside the ZIP. Keep the original files unchanged until the mapping is checked.

## Women's collection

| Product ID | Product image | Model-worn image | Mapping status |
|---|---|---|---|
| `W-TSHIRT-01` | `female_tshirt_1.png` | `female_tshirt_model_1.png` | Filename pair |
| `W-TSHIRT-02` | `female_tshirt_2.png` | `female_tshirt_model_2.png` | Filename pair |
| `W-SHIRT-01` | `female_shirt_1.png` | `female_shirt_model_1.png` | Filename pair |
| `W-SHIRT-02` | `female_shirt_2.png` | `female_shirt_model_2.png` | Filename pair |
| `W-TOP-01` | `female_top_1.png` | `female_top_model_1.png` | Filename pair |
| `W-TOP-02` | `female_top_2.png` | `female_top_model_2.png` | Filename pair |
| `W-TROUSER-01` | `female_trouser_1.png` | `female_trouser_model_1.png` | Filename pair |
| `W-JEANS-01` | `female_jeans_1.jpg` | `female_jeans_model_1.png` | Filename pair |
| `W-SKIRT-01` | `female_skirt_1.png` | `female_skirt_model_1.png` | Filename pair |
| `W-BLAZER-01` | `female_blazer_1.webp` | `generated/W-BLAZER-01.png` | Exact-reference retry, visually checked |
| `W-BLAZER-02` | `female_blazer_2.jpg` | `female_blazer_model_2.png` | Filename pair by suffix 2 |
| `W-BODYCON-01` | `female_bodycone_dress_1.png` | `female_bodycon_model_1.png` | Likely pair; product filename has `bodycone` typo |
| `W-BODYCON-02` | `female_bodycon_dress_2.png` | `female_bodycon_dress_model_2.png` | Filename pair by suffix 2 |
| `W-COORD-01` | `female_cordset_1.webp` | `generated/W-COORD-01.png` | Exact-reference retry; burgundy zip co-ord visually checked |
| `W-COORD-02` | `female_cordset_2.png` | `female_cordset_model_2.png` | Filename pair by suffix 2 |
| `W-JUMPSUIT-01` | `female_jumpsuit_1.png` | `female_jumpsuit_model_1.png` | Filename pair |
| `W-MAXI-01` | `female_maxi_dress_1.png` | `generated/W-LEHENGA-01.png` | Hidden from display: current model photo is white while the original is warm pale yellow; no exact yellow-worn asset was found in the supplied archives |
| `W-MAXI-02` | `female_maxi_dress_2.png` | `female_maxi dress_model_2.png` | Likely pair; model filename contains a space |
| `W-SAREE-01` | `female_saree_1.png` | `female_saree_model_1.png` | Filename pair |
| `W-SAREE-02` | `female_saree_2.jpg` | `female_saree_model_2.png` | Filename pair |
| `W-INDOWESTERN-01` | `indo-western_female_1.png` | `indo-western_female_model_1.png` | Filename pair |
| `W-KAFTAN-01` | `kaftan_1.jpg` | `kaftan_model_1.png` | Filename pair |
| `W-KAFTAN-02` | `kaftan_2.png` | `kaftan_model_2.png` | Filename pair |
| `W-KURTI-01` | `kurti_1.png` | `kurti_model_1.png` | Filename pair |
| `W-ABAYA-01` | `abaya_1.jpg` | `generated/w-abaya-001-model.webp` | Existing archive model photo visually verified against the open-front abaya's lace edging and sleeve embroidery |
| `W-ABAYA-02` | `abaya_2.jpg` | `abaya_model_2.png` | Likely pair by suffix 2 |

## Men's collection

| Product ID | Product image | Model-worn image | Mapping status |
|---|---|---|---|
| `M-TSHIRT-01` | `men_tshirt_1.png` | `men_tshirt_model_1.png` | Filename pair |
| `M-JEANS-01` | `men_jeans_1.png` | `men_jeans_model_1.png` | Filename pair |
| `M-JEANS-02` | `men_jeans_2.avif` | `men_jeans_model_2.png` | Filename pair by suffix 2 |
| `M-TROUSER-01` | `men_trouser_1.jpg` | `men_trouser_model_1.png` | Filename pair |
| `M-BLAZER-01` | `men_blazer_1.jpg` | `generated/m-blazer-001-model.webp` | Existing archive model photo visually verified against the plain tan blazer's lapels, two buttons and pocket layout |
| `M-BLAZER-02` | `men_blazer_2.jpg` | `men_blazer_model_2.png` | Filename pair by suffix 2 |
| `M-COORD-01` | `men_cordset_!.avif` | `generated/m-coord-001-model.webp` | Existing archive model photo visually verified against the navy short-sleeve shirt and matching drawstring trousers |
| `M-COORD-02` | `men_cordest_2.png` | `men_cordset_model_2.png` | Likely pair; product filename has `cordest` typo |
| `M-SHERWANI-01` | `men_sherwani_1.png` | `men_sherwani_model_1.png` | Filename pair |
| `M-SHERWANI-02` | `sherwani_2.png` | `sherwani_model_2.png` | Filename pair |
| `M-THOBE-01` | `men_thop_1.png` | `men_thop_model_1.png` | Likely pair; `thop` appears to be a typo for `thobe` |
| `M-THOBE-02` | `thop_2.png` | `thop_model_2.png` | Likely pair; `thop` appears to be a typo for `thobe` |

## Homepage model assets

Use these six files only for the homepage hero sequence, not as product model images:

- `model_1.jpg`
- `model_2.jpg`
- `model_3.jpg`
- `model_4.jpg`
- `model_5.jpg`
- `model_6.jpg`

## Important implementation rules for Manus

1. Every product record must have a unique, stable `productId` and exactly one `productImage` path.
2. If a matching model-worn image exists, assign it explicitly to that same product record as `modelImage`. Do not select model images by category, array order, random choice, or carousel position.
3. The product-image-to-model-image hover/tap transformation must stay within the same product record. It must never switch to another saree, dress, shirt, trouser, or other item in the same category.
4. Keep women's and men's collections separate. Women's routes must only query `gender: "women"`; men's routes must only query `gender: "men"`.
5. If `modelImage` is missing, show the product image in both states or disable the transformation for that product. Do not substitute another model image.
6. Do not treat the six `model_1.jpg` to `model_6.jpg` homepage hero assets as product model images.
7. The mappings marked "likely" are based on filename numbering and naming similarity only. Visually verify them before publishing; filenames alone cannot prove the garment is identical.

## Filename issues to review

- `female_bodycone_dress_1.png` likely should be `female_bodycon_dress_1.png`.
- `female_maxi dress_model_2.png` contains a space; consider `female_maxi_dress_model_2.png`.
- `men_cordest_2.png` likely should be `men_cordset_2.png`.
- `men_cordset_!.avif` contains `!`; confirm whether it is product 1 before renaming.
- `men_thop_1.png`, `men_thop_model_1.png`, `thop_2.png`, and `thop_model_2.png` use `thop`; confirm and standardize to `thobe` if correct.

Do not rename files until the owner confirms the intended corrections and any ambiguous pairings.


## Current redesign update (December 2026)


The supplied source archive also contains unchanged model photos for `W-ABAYA-01`, `M-BLAZER-01`, and `M-COORD-01`; these are now assigned after visual comparison. The existing white-worn Mira image remains recorded as a mismatch but is not displayed, because the product original is pale yellow and no exact yellow model-worn image was found in the supplied archives. The other 37 current product pairs were visually audited; confirmed matches were preserved. No new images were generated and the 79 original source images remain unchanged.
