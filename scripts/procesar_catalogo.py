import io
import json
import math
from pathlib import Path

import cv2
import imagehash
import numpy as np
import pymupdf
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw

PDF_PATH = Path("catalogo-fuente/CATALOGO 8.pdf")
RAW_DIR = Path("scripts/raw")
WEBP_DIR = Path("scripts/output_webp")
DEBUG_DIR = Path("scripts/debug")
MANIFEST_RAW_PATH = Path("scripts/manifest_raw.json")

RAW_DIR.mkdir(parents=True, exist_ok=True)
WEBP_DIR.mkdir(parents=True, exist_ok=True)
DEBUG_DIR.mkdir(parents=True, exist_ok=True)

# Pares de duplicados donde el mismo recorte exacto de joya/caja fue pegado sobre otro fondo (navideño, hojas, etc.)
# Mapea xref_menor_calidad -> xref_mayor_calidad_conservado (o ambos se agrupan en el mismo cluster y gana mayor resolución)
BACKGROUND_SWAP_EQUIVALENTS = [
    (56, 86),    # P.06 izq (1083x1083) vs P.13 centro (693x694 tronco)
    (52, 62),    # P.05 izq (1033x1033) vs P.07 der (554x739 caja azul)
    (98, 107),   # P.16 izq (963x1266) vs P.18 der (1009x1211 mismo par oro diagonal)
    (114, 115),  # P.20 izq (816x1088) vs P.20 der (833x1110 misma caja vino)
    (216, 233),  # P.42 izq (936x1228) vs P.46 der (963x1287 mismo trilogía oro en fondo navideño)
    (244, 253),  # P.49 izq (816x1088 árbol navidad) vs P.51 der (829x1105 pinos nieve, misma caja vino)
]


def are_bg_swap_equivalents(xref_a: int, xref_b: int) -> bool:
    pair = {xref_a, xref_b}
    return any(pair == {a, b} for a, b in BACKGROUND_SWAP_EQUIVALENTS)


def extract_pil_from_xref(doc: pymupdf.Document, xref: int) -> Image.Image:
    pix = pymupdf.Pixmap(doc, xref)
    if pix.colorspace is None:
        base_img = doc.extract_image(xref)
        return Image.open(io.BytesIO(base_img["image"])).convert("RGB")
    if pix.n - pix.alpha != 3:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    if pix.alpha:
        arr = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, 4)
        alpha = arr[:, :, 3:4].astype(np.float32) / 255.0
        rgb = arr[:, :, :3].astype(np.float32) * alpha + 255.0 * (1.0 - alpha)
        return Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8), mode="RGB")
    arr = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, 3)
    return Image.fromarray(arr.copy(), mode="RGB")


def trim_uniform_borders(arr: np.ndarray, max_trim_ratio: float = 0.06) -> np.ndarray:
    h, w, _ = arr.shape
    max_y = int(h * max_trim_ratio)
    max_x = int(w * max_trim_ratio)

    def is_border_line(line: np.ndarray) -> bool:
        std = float(np.std(line))
        mean = float(np.mean(line))
        return (mean > 246 and std < 6.0) or std < 2.2

    top = 0
    while top < max_y and is_border_line(arr[top, :, :]):
        top += 1
    bottom = h
    while (h - bottom) < max_y and bottom > top + 100 and is_border_line(arr[bottom - 1, :, :]):
        bottom -= 1
    left = 0
    while left < max_x and is_border_line(arr[:, left, :]):
        left += 1
    right = w
    while (w - right) < max_x and right > left + 100 and is_border_line(arr[:, right - 1, :]):
        right -= 1

    return arr[top:bottom, left:right]


def clean_specific_flyers(arr: np.ndarray, page_num: int, xref: int) -> np.ndarray:
    h, w, _ = arr.shape
    bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)

    if page_num == 6 and xref == 57:
        mask = np.zeros((h, w), dtype=np.uint8)
        roi_top = bgr[int(h * 0.06):int(h * 0.21), int(w * 0.14):int(w * 0.88)]
        gray_top = cv2.cvtColor(roi_top, cv2.cvtColor(roi_top, cv2.COLOR_BGR2GRAY) if False else cv2.COLOR_BGR2GRAY)
        _, th_top = cv2.threshold(gray_top, 185, 255, cv2.THRESH_BINARY)
        th_top = cv2.dilate(th_top, np.ones((5, 5), np.uint8), iterations=2)
        mask[int(h * 0.06):int(h * 0.21), int(w * 0.14):int(w * 0.88)] = th_top
        mask[int(h * 0.75):int(h * 0.94), int(w * 0.59):int(w * 0.97)] = 255
        bgr = cv2.inpaint(bgr, mask, inpaintRadius=9, flags=cv2.INPAINT_TELEA)
        bgr = bgr[int(h * 0.04):int(h * 0.96), int(w * 0.14):int(w * 0.86)]

    elif page_num == 25 and xref == 134:
        mask = np.zeros((h, w), dtype=np.uint8)
        mask[0:int(h * 0.19), 0:int(w * 0.19)] = 255
        mask[0:int(h * 0.10), int(w * 0.72):w] = 255
        mask[int(h * 0.79):h, 0:w] = 255
        bgr = cv2.inpaint(bgr, mask, inpaintRadius=11, flags=cv2.INPAINT_TELEA)
        pad = int(min(h, w) * 0.06)
        bgr = bgr[pad:h - int(h * 0.10), pad:w - pad]

    elif page_num == 2 and xref == 28:
        mask = np.zeros((h, w), dtype=np.uint8)
        mask[0:int(h * 0.16), 0:int(w * 0.23)] = 255
        mask[int(h * 0.90):h, int(w * 0.12):int(w * 0.88)] = 255
        bgr = cv2.inpaint(bgr, mask, inpaintRadius=7, flags=cv2.INPAINT_TELEA)
        bgr = bgr[int(h * 0.08):int(h * 0.94), :]

    return cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)


def detect_watermark_band_score(gray: np.ndarray, y_start: int, y_end: int) -> float:
    """Detecta densidad de trazos tipográficos finos (marca de agua JS / JOYERIA) en franja superior o inferior."""
    band = gray[y_start:y_end, :]
    if band.size == 0:
        return 0.0
    # Top-hat y Black-hat resaltan letras finas claras u oscuras sobre fondos lisos
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (9, 9))
    blackhat = cv2.morphologyEx(band, cv2.MORPH_BLACKHAT, kernel)
    tophat = cv2.morphologyEx(band, cv2.MORPH_TOPHAT, kernel)
    strokes = np.maximum(blackhat, tophat)
    return float(np.mean(strokes > 42))


def clean_sliced_edge_text(sq_rgb: np.ndarray, is_box_photo: bool) -> np.ndarray:
    """
    Si tras el recorte 1:1 quedó una fracción cortada de marca de agua sobre el borde
    superior o inferior (primer/último 11.5% de altura) en fotos de primer plano sin caja,
    la limpia suavemente con inpainting sin tocar jamás la zona central [13%..87%].
    """
    if is_box_photo:
        return sq_rgb
    h, w, _ = sq_rgb.shape
    bgr = cv2.cvtColor(sq_rgb, cv2.COLOR_RGB2BGR)
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (47, 47))
    bh = cv2.morphologyEx(gray, cv2.MORPH_BLACKHAT, kernel)
    th = cv2.morphologyEx(gray, cv2.MORPH_TOPHAT, kernel)

    mask = np.zeros((h, w), dtype=np.uint8)
    strip_h = int(h * 0.115)

    for y0, y1 in [(0, strip_h), (h - strip_h, h)]:
        sub_bh = bh[y0:y1, :]
        sub_th = th[y0:y1, :]
        sub_gray = gray[y0:y1, :]
        dark_letters = (sub_bh > 44) & (sub_gray < 95)
        light_letters = (sub_th > 54) & (sub_gray > 180)
        cand = (dark_letters | light_letters).astype(np.uint8) * 255
        num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(cand, connectivity=8)
        clean_strip = np.zeros_like(cand)
        for lbl in range(1, num_labels):
            cw = stats[lbl, cv2.CC_STAT_WIDTH]
            ch = stats[lbl, cv2.CC_STAT_HEIGHT]
            area = stats[lbl, cv2.CC_STAT_AREA]
            if 6 <= area <= int(w * h * 0.014) and cw < int(w * 0.36) and ch <= strip_h:
                clean_strip[labels == lbl] = 255
        if np.count_nonzero(clean_strip) > 20:
            clean_strip = cv2.dilate(clean_strip, np.ones((7, 7), np.uint8), iterations=1)
            mask[y0:y1, :] = clean_strip

    if np.count_nonzero(mask) > 0:
        bgr = cv2.inpaint(bgr, mask, inpaintRadius=8, flags=cv2.INPAINT_TELEA)
    return cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)


def smart_square_crop_or_pad(arr: np.ndarray, page_num: int, xref: int) -> np.ndarray:
    h, w, _ = arr.shape
    if abs(h - w) <= 4:
        side = min(h, w)
        return arr[:side, :side]

    # Fotos verticales con dos anillos apilados arriba/abajo (incluye P.04 der caja roja xref=49)
    vertical_dual_stack = {(4, 49), (17, 102), (17, 103), (19, 110), (19, 111), (22, 121), (22, 122)}
    if (page_num, xref) in vertical_dual_stack and h > w:
        diff = h - w
        pad_left = diff // 2
        pad_right = diff - pad_left
        bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)
        padded = cv2.copyMakeBorder(bgr, 0, 0, pad_left, pad_right, cv2.BORDER_REFLECT_101)
        blurred = cv2.GaussianBlur(padded, (51, 51), 16)
        alpha = np.ones((h, h, 1), dtype=np.float32)
        ramp_l = np.linspace(0.0, 1.0, max(pad_left, 1), dtype=np.float32)
        ramp_r = np.linspace(1.0, 0.0, max(pad_right, 1), dtype=np.float32)
        if pad_left > 0:
            alpha[:, :pad_left, 0] = ramp_l * 0.30
        if pad_right > 0:
            alpha[:, h - pad_right:, 0] = ramp_r * 0.30
        blended = padded.astype(np.float32) * alpha + blurred.astype(np.float32) * (1.0 - alpha)
        return cv2.cvtColor(np.clip(blended, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB)

    gray_u8 = cv2.cvtColor(arr, cv2.COLOR_RGB2GRAY)
    gray = gray_u8.astype(np.float32)
    gx = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
    mag = cv2.magnitude(gx, gy)

    hsv = cv2.cvtColor(arr, cv2.COLOR_RGB2HSV).astype(np.float32)
    sat = hsv[:, :, 1]
    energy = mag + 0.38 * sat

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cy_bias = 0.54 * h if h > w else 0.50 * h
    cx_bias = 0.50 * w
    weight = np.exp(-(((xx - cx_bias) / (0.30 * w)) ** 2 + ((yy - cy_bias) / (0.28 * h)) ** 2))
    weighted = energy * weight

    total_w = float(np.sum(weighted)) + 1e-6
    cx = float(np.sum(weighted * xx) / total_w)
    cy = float(np.sum(weighted * yy) / total_w)

    side = min(h, w)
    # Páginas con estuche vino/azul donde el logotipo JS está impreso en la tapa interior del estuche
    is_box_photo = page_num in {2, 3, 5, 7, 20, 21, 23, 24, 29, 30, 31, 32, 47, 48, 49, 50, 51, 52, 53, 54} or (page_num == 55 and xref == 265) or (page_num == 43 and xref == 220)

    if h > w:
        slack = h - side
        y0 = int(round(cy - side * 0.5))
        # En fotos macro sin caja, alejar la ventana cuadrada de la marca de agua superior o inferior
        if not is_box_photo and slack >= 80:
            top_wm = detect_watermark_band_score(gray_u8, int(h * 0.03), int(h * 0.25))
            bot_wm = detect_watermark_band_score(gray_u8, int(h * 0.75), int(h * 0.97))
            if top_wm > bot_wm * 1.35 and top_wm > 0.012:
                # Marca de agua arriba -> desplazar encuadre hacia abajo respetando la joya
                min_safe_y0 = max(0, min(slack, int(round(cy - side * 0.39))))
                y0 = max(y0, min(slack, max(int(slack * 0.85), min_safe_y0)))
            elif bot_wm > top_wm * 1.35 and bot_wm > 0.012:
                # Marca de agua abajo -> desplazar encuadre hacia arriba respetando la joya
                max_safe_y0 = max(0, min(slack, int(round(cy - side * 0.61))))
                y0 = min(y0, max(0, min(int(slack * 0.15), max_safe_y0)))

        y0 = max(0, min(h - side, y0))
        cropped = arr[y0:y0 + side, 0:side]
        return clean_sliced_edge_text(cropped, is_box_photo=is_box_photo)
    else:
        x0 = int(round(cx - side * 0.5))
        x0 = max(0, min(w - side, x0))
        return arr[0:side, x0:x0 + side]


def enhance_luxury_jewelry(arr: np.ndarray) -> Image.Image:
    h, w, _ = arr.shape
    pil_img = Image.fromarray(arr, mode="RGB")

    if min(h, w) < 800:
        inter = pil_img.resize((1080, 1080), Image.Resampling.LANCZOS)
        bgr_up = cv2.cvtColor(np.array(inter), cv2.COLOR_RGB2BGR)
        den = cv2.bilateralFilter(bgr_up, d=5, sigmaColor=24, sigmaSpace=24)
        arr_1080 = cv2.cvtColor(den, cv2.COLOR_BGR2RGB)
    else:
        arr_1080 = np.array(pil_img.resize((1080, 1080), Image.Resampling.LANCZOS))

    img_f = arr_1080.astype(np.float32)
    lum = 0.299 * img_f[:, :, 0] + 0.587 * img_f[:, :, 1] + 0.114 * img_f[:, :, 2]
    max_c = np.max(img_f, axis=2)
    min_c = np.min(img_f, axis=2)
    low_sat_mask = (lum > 75) & (lum < 238) & ((max_c - min_c) < 34)
    if np.count_nonzero(low_sat_mask) > 4000:
        means = [float(np.mean(img_f[:, :, c][low_sat_mask])) for c in range(3)]
        avg_gray = sum(means) / 3.0
        gains = [np.clip(avg_gray / (m + 1e-5), 0.94, 1.06) for m in means]
        for c in range(3):
            g = 1.0 + 0.55 * (gains[c] - 1.0)
            img_f[:, :, c] = np.clip(img_f[:, :, c] * g, 0, 255)

    bgr = cv2.cvtColor(img_f.astype(np.uint8), cv2.COLOR_RGB2BGR)

    smooth = cv2.bilateralFilter(bgr, d=5, sigmaColor=22, sigmaSpace=22)
    gray_edge = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY).astype(np.float32)
    gx = cv2.Sobel(gray_edge, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(gray_edge, cv2.CV_32F, 0, 1, ksize=3)
    edge_strength = np.clip(cv2.magnitude(gx, gy) / 55.0, 0.0, 1.0)[:, :, None]
    bgr = np.clip(bgr.astype(np.float32) * edge_strength + smooth.astype(np.float32) * (1.0 - edge_strength), 0, 255).astype(np.uint8)

    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB)
    l_chan, a_chan, b_chan = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=1.35, tileGridSize=(8, 8))
    l_clahe = clahe.apply(l_chan)
    l_blended = cv2.addWeighted(l_chan, 0.58, l_clahe, 0.42, 0)

    p92 = float(np.percentile(l_blended, 92))
    if p92 < 195:
        boost = min(1.10, 205.0 / max(p92, 120.0))
        l_blended = np.clip(l_blended.astype(np.float32) * boost, 0, 255).astype(np.uint8)

    lab_out = cv2.merge([l_blended, a_chan, b_chan])
    rgb_out = cv2.cvtColor(lab_out, cv2.COLOR_LAB2RGB)

    final_pil = Image.fromarray(rgb_out, mode="RGB")
    final_pil = ImageEnhance.Color(final_pil).enhance(1.04)
    final_pil = final_pil.filter(ImageFilter.UnsharpMask(radius=1.15, percent=115, threshold=4))
    return final_pil


def compute_hashes(pil_img: Image.Image):
    full_phash = imagehash.phash(pil_img, hash_size=8)
    w, h = pil_img.size
    side = min(w, h)
    left = (w - side) // 2
    top = (h - side) // 2
    sq = pil_img.crop((left, top, left + side, top + side))
    center_phash = imagehash.phash(sq, hash_size=8)
    inner_m = int(side * 0.24)
    inner = sq.crop((inner_m, inner_m, side - inner_m, side - inner_m))
    inner_phash = imagehash.phash(inner, hash_size=8)
    return full_phash, center_phash, inner_phash


def main():
    doc = pymupdf.open(PDF_PATH)
    total_pages = len(doc)

    xref_page_counts = {}
    for p_idx in range(total_pages):
        for img in doc[p_idx].get_images(full=True):
            xref_page_counts[img[0]] = xref_page_counts.get(img[0], 0) + 1

    template_xrefs = {x for x, cnt in xref_page_counts.items() if cnt >= 5}

    candidates = []
    skipped_decorations = []

    for p_idx in range(total_pages):
        page_num = p_idx + 1
        if page_num in (1, 56):
            continue
        page = doc[p_idx]
        page_imgs = []
        for img in page.get_images(full=True):
            xref = img[0]
            if xref in template_xrefs:
                continue
            w, h = img[2], img[3]
            aspect = w / max(h, 1)
            if w < 340 or h < 340 or aspect > 2.25 or aspect < 0.35:
                skipped_decorations.append({"page": page_num, "xref": xref, "width": w, "height": h, "reason": "non_product_banner_or_icon"})
                continue
            if page_num == 25 and xref == 135:
                skipped_decorations.append({"page": page_num, "xref": xref, "width": w, "height": h, "reason": "wedding_couple_flyer_duplicate_of_p13_xref87"})
                continue

            rects = page.get_image_rects(xref)
            x_pos = rects[0].x0 if rects else 0.0
            page_imgs.append((x_pos, xref, w, h))

        page_imgs.sort(key=lambda t: t[0])
        for slot_idx, (x_pos, xref, w, h) in enumerate(page_imgs, start=1):
            pil_raw = extract_pil_from_xref(doc, xref)
            f_ph, c_ph, i_ph = compute_hashes(pil_raw)
            candidates.append({
                "page": page_num,
                "slot": slot_idx,
                "x_pos": round(x_pos, 1),
                "xref": xref,
                "width": pil_raw.width,
                "height": pil_raw.height,
                "pixels": pil_raw.width * pil_raw.height,
                "pil": pil_raw,
                "phash": f_ph,
                "center_phash": c_ph,
                "inner_phash": i_ph,
            })

    print(f"Extracted raw product placements: {len(candidates)} (skipped banners/flyer-couple: {len(skipped_decorations)})")

    clusters = []
    duplicates_discarded = []

    for cand in candidates:
        matched_cluster = None
        match_dist = None
        match_reason = "phash"
        for cl in clusters:
            rep = cl["best"]
            if cand["xref"] == rep["xref"]:
                matched_cluster = cl
                match_dist = 0
                match_reason = "identical_xref"
                break
            if any(are_bg_swap_equivalents(cand["xref"], m["xref"]) for m in cl["members"]):
                matched_cluster = cl
                match_dist = int(cand["inner_phash"] - rep["inner_phash"])
                match_reason = "same_ring_cutout_bg_swap"
                break
            d_full = cand["phash"] - rep["phash"]
            d_center = cand["center_phash"] - rep["center_phash"]
            d_inner = cand["inner_phash"] - rep["inner_phash"]
            min_d = min(d_full, d_center)
            if min_d <= 6 or (d_inner <= 3 and min_d <= 8):
                matched_cluster = cl
                match_dist = int(min_d)
                match_reason = "perceptual_hash_le_6"
                break

        if matched_cluster is None:
            clusters.append({
                "first_page": cand["page"],
                "first_slot": cand["slot"],
                "all_pages": [cand["page"]],
                "best": cand,
                "members": [cand],
            })
        else:
            matched_cluster["all_pages"].append(cand["page"])
            matched_cluster["members"].append(cand)
            prev_best = matched_cluster["best"]
            if cand["pixels"] > prev_best["pixels"]:
                duplicates_discarded.append({
                    "discarded_page": prev_best["page"],
                    "discarded_xref": prev_best["xref"],
                    "discarded_dims": f"{prev_best['width']}x{prev_best['height']}",
                    "kept_page": cand["page"],
                    "kept_xref": cand["xref"],
                    "kept_dims": f"{cand['width']}x{cand['height']}",
                    "phash_distance": match_dist,
                    "reason": match_reason,
                })
                matched_cluster["best"] = cand
            else:
                duplicates_discarded.append({
                    "discarded_page": cand["page"],
                    "discarded_xref": cand["xref"],
                    "discarded_dims": f"{cand['width']}x{cand['height']}",
                    "kept_page": prev_best["page"],
                    "kept_xref": prev_best["xref"],
                    "kept_dims": f"{prev_best['width']}x{prev_best['height']}",
                    "phash_distance": match_dist,
                    "reason": match_reason,
                })

    clusters.sort(key=lambda cl: (cl["first_page"], cl["first_slot"]))
    print(f"Unique jewelry pieces after strict deduplication: {len(clusters)} (discarded duplicates: {len(duplicates_discarded)})")

    for f in RAW_DIR.glob("*"):
        f.unlink()
    for f in WEBP_DIR.glob("*"):
        f.unlink()
    for f in DEBUG_DIR.glob("*"):
        f.unlink()

    manifest_items = []
    processed_thumbs = []

    for idx, cl in enumerate(clusters, start=1):
        best = cl["best"]
        code = f"JS-{idx:03d}"
        slug_id = f"js-{idx:03d}"
        raw_filename = f"{slug_id}_p{best['page']:02d}_x{best['xref']}.png"
        webp_filename = f"{slug_id}.webp"

        raw_path = RAW_DIR / raw_filename
        webp_path = WEBP_DIR / webp_filename

        best["pil"].save(raw_path, format="PNG")

        arr = np.array(best["pil"])
        arr = trim_uniform_borders(arr)
        arr = clean_specific_flyers(arr, best["page"], best["xref"])
        arr_sq = smart_square_crop_or_pad(arr, best["page"], best["xref"])
        enhanced_pil = enhance_luxury_jewelry(arr_sq)

        enhanced_pil.save(webp_path, format="WEBP", quality=88, method=6)
        size_kb = round(webp_path.stat().st_size / 1024.0, 1)

        manifest_items.append({
            "index": idx,
            "code": code,
            "first_page": cl["first_page"],
            "source_page": best["page"],
            "source_slot": best["slot"],
            "all_pages": sorted(list(set(cl["all_pages"]))),
            "xref": best["xref"],
            "original_width": best["width"],
            "original_height": best["height"],
            "phash": str(best["phash"]),
            "raw_file": str(raw_path.as_posix()),
            "webp_file": str(webp_path.as_posix()),
            "webp_width": 1080,
            "webp_height": 1080,
            "webp_size_kb": size_kb,
        })
        processed_thumbs.append((code, cl["first_page"], best["page"], best["xref"], enhanced_pil))

    manifest = {
        "pdf_source": str(PDF_PATH.as_posix()),
        "total_pdf_pages": total_pages,
        "total_raw_product_extractions": len(candidates),
        "skipped_non_product_or_couple_flyer": len(skipped_decorations),
        "duplicates_discarded_count": len(duplicates_discarded),
        "unique_pieces_count": len(manifest_items),
        "avg_webp_size_kb": round(sum(i["webp_size_kb"] for i in manifest_items) / max(len(manifest_items), 1), 1),
        "duplicates_discarded": duplicates_discarded,
        "skipped_details": skipped_decorations,
        "items": manifest_items,
    }
    MANIFEST_RAW_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")

    cols, rows = 5, 5
    cell = 260
    per_sheet = cols * rows
    total_sheets = math.ceil(len(processed_thumbs) / per_sheet)

    for s_idx in range(total_sheets):
        chunk = processed_thumbs[s_idx * per_sheet:(s_idx + 1) * per_sheet]
        sheet = Image.new("RGB", (cols * cell, rows * (cell + 34)), (24, 20, 25))
        draw = ImageDraw.Draw(sheet)
        for i, (code, first_p, src_p, xr, img) in enumerate(chunk):
            r = i // cols
            c = i % cols
            x = c * cell
            y = r * (cell + 34)
            thumb = img.resize((cell - 8, cell - 8), Image.Resampling.LANCZOS)
            sheet.paste(thumb, (x + 4, y + 4))
            label = f"{code} (P.{first_p:02d}/x{xr})"
            draw.text((x + 8, y + cell), label, fill=(248, 210, 218))
        sheet_path = DEBUG_DIR / f"contact_sheet_{s_idx + 1:02d}.jpg"
        sheet.save(sheet_path, format="JPEG", quality=90)

    print(f"Manifest saved to {MANIFEST_RAW_PATH}")
    print(f"Average WebP size: {manifest['avg_webp_size_kb']} KB across {len(manifest_items)} 1080x1080 images.")
    print(f"Generated {total_sheets} visual contact sheets in {DEBUG_DIR}")


if __name__ == "__main__":
    main()
