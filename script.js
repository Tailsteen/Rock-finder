// script.js


import { rocks } from "./rock.js";
import { openRockModal } from './popuprock.js';

function init() {
  // Query DOM elements (do this inside init so elements exist)
  const inputView = document.getElementById("input-view");
  const resultsView = document.getElementById("results-view");
  const finalView = document.getElementById("final-view");
  const allRocksView = document.getElementById("all-rocks-view");
  const matchesList = document.getElementById("matches-list");
  const finalCard = document.getElementById("final-card");
  const uploadedImages = document.getElementById("uploaded-images");
  const allRocksList = document.getElementById("all-rocks-list");

  const inputColor = document.getElementById("input-color");
  const inputTexture = document.getElementById("input-texture");
  const inputHardness = document.getElementById("input-hardness");
  const inputWeight = document.getElementById("input-weight");
  const inputFeatures = document.getElementById("input-features");

  const findBtn = document.getElementById("find-btn");
  const noneBtn = document.getElementById("none-btn");
  const backToInputBtn = document.getElementById("back-to-input");
  const identifyAnotherBtn = document.getElementById("identify-another");
  const resetBtn = document.getElementById("reset-btn");
  const imageUpload = document.getElementById("image-upload");

  // Defensive: ensure required nodes exist
  if (!inputView || !resultsView || !finalView || !matchesList || !finalCard) {
    console.error('script.js: required DOM nodes missing');
    return;
  }

  // Event wiring with guards
  if (findBtn) {
    findBtn.addEventListener("click", () => {
      const query = gatherInputs();
      const matches = findMatches(query);
      showMatches(matches);
    });
  }

  if (noneBtn) noneBtn.addEventListener("click", () => switchView(inputView));
  if (backToInputBtn) backToInputBtn.addEventListener("click", () => switchView(inputView));
  if (identifyAnotherBtn) identifyAnotherBtn.addEventListener("click", resetAll);
  if (resetBtn) resetBtn.addEventListener("click", resetAll);
  if (imageUpload) imageUpload.addEventListener("change", handleImageUpload);

  /* view helpers */
  function switchView(view) {
    [inputView, resultsView, finalView, allRocksView].forEach(v => v && v.classList.add("hidden"));
    view && view.classList.remove("hidden");
  }

  /* Gather inputs into normalized array of tokens */
  function gatherInputs() {
    const raw = [
      inputColor?.value || "",
      inputTexture?.value || "",
      inputHardness?.value || "",
      inputWeight?.value || "",
      inputFeatures?.value || ""
    ].join(" ").toLowerCase();

    return raw
      .split(/[\s,;]+/)
      .map(s => s.trim())
      .filter(s => s.length > 0);
  }

  /* Simple scoring algorithm */
  function findMatches(tokens) {
    if (tokens.length === 0) {
      return rocks.slice(0, 3);
    }

    const scored = rocks.map(r => {
      let score = 0;
      const keywords = [
        r.type,
        r.hardness,
        r.weight,
        r.luster,
        ...(Array.isArray(r.color) ? r.color : []),
        ...(Array.isArray(r.texture) ? r.texture : []),
        ...(Array.isArray(r.features) ? r.features : []),
        r.name
      ].map(k => String(k || "").toLowerCase());

      tokens.forEach(t => {
        keywords.forEach(k => {
          if (!k) return;
          if (k.includes(t) || t.includes(k)) score += 1;
        });
      });

      return { rock: r, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const top = scored.filter(s => s.score > 0).slice(0, 5).map(s => s.rock);
    return top.length ? top : rocks.slice(0, 3);
  }

  /* Render matches list */
  function showMatches(list) {
    matchesList.innerHTML = "";
    list.forEach(r => {
      const card = document.createElement("div");
      card.className = "match-card";
      card.innerHTML = `
        <img src="${(r.imageUrls && r.imageUrls[0]) || ''}" alt="${escapeHtml(r.name)}">
        <div class="match-info">
          <div style="font-weight:700">${escapeHtml(r.name)}</div>
          <div class="small">${escapeHtml(r.type)} · ${escapeHtml(r.hardness)}</div>
          <div class="small" style="margin-top:6px">${escapeHtml((r.description || '').slice(0, 80))}...</div>
          <div style="margin-top:8px">
            <button class="purple-btn choose-btn">This is my rock</button>
          </div>
        </div>
      `;
      const btn = card.querySelector(".choose-btn");
      if (btn) btn.addEventListener("click", () => selectRock(r));
      matchesList.appendChild(card);
    });

    switchView(resultsView);
  }

  /* When user selects a rock show full details and allow uploads */
  let currentRock = null;
  function selectRock(r) {
    currentRock = r;
    renderFinal(r);
    switchView(finalView);
  }

  /* Render final card with full info */
  function renderFinal(r) {
    finalCard.innerHTML = `
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start">
        <div style="min-width:240px">
          <img src="${(r.imageUrls && r.imageUrls[0]) || ''}" alt="${escapeHtml(r.name)}" style="width:240px;height:240px;object-fit:cover;border-radius:8px">
        </div>
        <div style="flex:1">
          <h3 style="margin:0 0 8px">${escapeHtml(r.name)}</h3>
          <div class="small"><strong>Type</strong> ${escapeHtml(r.type)}</div>
          <div class="small"><strong>Colors</strong> ${escapeHtml((Array.isArray(r.color) ? r.color.join(", ") : ""))}</div>
          <div class="small"><strong>Texture</strong> ${escapeHtml((Array.isArray(r.texture) ? r.texture.join(", ") : ""))}</div>
          <div class="small"><strong>Hardness</strong> ${escapeHtml(r.hardness)}</div>
          <div class="small"><strong>Weight</strong> ${escapeHtml(r.weight)}</div>
          <div class="small"><strong>Features</strong> ${escapeHtml((Array.isArray(r.features) ? r.features.join(", ") : ""))}</div>
          <p style="margin-top:10px">${escapeHtml(r.description || "")}</p>
        </div>
      </div>
    `;
    refreshUploadedImages();
  }

  /* Handle image uploads client side and attach to currentRock */
  function handleImageUpload(e) {
    if (!currentRock) return;
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        currentRock.imageUrls = currentRock.imageUrls || [];
        currentRock.imageUrls.unshift(reader.result);
        refreshUploadedImages();
      };
      reader.readAsDataURL(file);
    });
    if (e.target) e.target.value = "";
  }

  /* Update thumbnail grid for uploaded images */
  function refreshUploadedImages() {
    if (!uploadedImages) return;
    uploadedImages.innerHTML = "";
    if (!currentRock || !currentRock.imageUrls) return;
    currentRock.imageUrls.forEach((src, idx) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${currentRock.name} image ${idx+1}`;
      uploadedImages.appendChild(img);
    });
  }

  /* Utility escape to avoid HTML injection */
  function escapeHtml(str) {
    return String(str || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  /* Reset input fields and go to input view */
  function resetAll() {
    if (inputColor) inputColor.value = "";
    if (inputTexture) inputTexture.value = "";
    if (inputHardness) inputHardness.value = "";
    if (inputWeight) inputWeight.value = "";
    if (inputFeatures) inputFeatures.value = "";
    currentRock = null;
    if (uploadedImages) uploadedImages.innerHTML = "";
    switchView(inputView);
  }

  /* Initialize default view */
  resetAll();
}

// Run init after DOM is ready
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
