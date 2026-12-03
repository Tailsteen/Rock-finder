// popuprock.js
// Module exports a single function: openRockModal(rock)
// It also installs modal event handlers after DOM is ready.

export function openRockModal(rock) {
  const modal = document.getElementById('rock-modal');
  const modalBody = document.getElementById('modal-body');
  if (!modal || !modalBody) return;

  const safe = escapeHtml;
  const imageUrl = (rock.imageUrls && rock.imageUrls.length > 0) ? rock.imageUrls[0] : 'images/placeholder.jpg';

  modalBody.innerHTML = `
    <img src="${safe(imageUrl)}" alt="${safe(rock.name)}" class="modal-rock-image" onerror="this.src='images/placeholder.jpg'">
    <h2 class="modal-rock-title">${safe(rock.name)}</h2>
    <span class="modal-rock-type">${safe(rock.type || '')}</span>

    <div class="modal-section">
      <h3 class="modal-section-title">Description</h3>
      <p class="modal-section-content">${safe(rock.description || 'No description available.')}</p>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">Physical Properties</h3>
      <div class="modal-property-grid">
        <div class="modal-property">
          <div class="modal-property-label">Hardness</div>
          <div class="modal-property-value">${safe(rock.hardness || 'N/A')}</div>
        </div>
        <div class="modal-property">
          <div class="modal-property-label">Weight</div>
          <div class="modal-property-value">${safe(rock.weight || 'N/A')}</div>
        </div>
        <div class="modal-property">
          <div class="modal-property-label">Luster</div>
          <div class="modal-property-value">${safe(rock.luster || 'N/A')}</div>
        </div>
      </div>
    </div>

    ${Array.isArray(rock.color) && rock.color.length > 0 ? `
      <div class="modal-section">
        <h3 class="modal-section-title">Colors</h3>
        <ul class="modal-list">
          ${rock.color.map(c => `<li>${safe(c)}</li>`).join('')}
        </ul>
      </div>
    ` : ''}

    ${Array.isArray(rock.texture) && rock.texture.length > 0 ? `
      <div class="modal-section">
        <h3 class="modal-section-title">Texture</h3>
        <ul class="modal-list">
          ${rock.texture.map(t => `<li>${safe(t)}</li>`).join('')}
        </ul>
      </div>
    ` : ''}

    ${Array.isArray(rock.features) && rock.features.length > 0 ? `
      <div class="modal-section">
        <h3 class="modal-section-title">Key Features</h3>
        <ul class="modal-list">
          ${rock.features.map(f => `<li>${safe(f)}</li>`).join('')}
        </ul>
      </div>
    ` : ''}
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeRockModal() {
  const modal = document.getElementById('rock-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

/* Setup event handlers for modal controls (safe, idempotent) */
function setupModalHandlers() {
  const closeBtn = document.getElementById('close-modal');
  if (closeBtn && !closeBtn.dataset.popupHandlerInstalled) {
    closeBtn.addEventListener('click', closeRockModal);
    closeBtn.dataset.popupHandlerInstalled = '1';
  }

  const modal = document.getElementById('rock-modal');
  if (modal && !modal.dataset.popupHandlerInstalled) {
    modal.addEventListener('click', function (e) {
      if (e.target === this) closeRockModal();
    });
    modal.dataset.popupHandlerInstalled = '1';
  }

  if (!document.body.dataset.popupKeydownInstalled) {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeRockModal();
    });
    document.body.dataset.popupKeydownInstalled = '1';
  }
}

/* Basic HTML-escape helper */
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* Initialize handlers after DOM is ready */
function init() {
  setupModalHandlers();
}

/* Run init when DOM is parsed */
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
