// allRocks.js
import { rocks } from './rock.js';
import { openRockModal } from './popuprock.js';

function createRockCard(rock) {
  const card = document.createElement('div');
  card.className = 'all-rock-card';
  card.tabIndex = 0;

  // image
  const img = document.createElement('img');
  img.src = (rock.imageUrls && rock.imageUrls[0]) || 'images/placeholder.jpg';
  img.alt = rock.name || 'rock';
  img.onerror = function () { this.src = 'images/placeholder.jpg'; };

  // info container
  const info = document.createElement('div');
  info.className = 'all-rock-card-info';

  const title = document.createElement('h3');
  title.textContent = rock.name || 'Unknown';

  const meta = document.createElement('p');
  meta.textContent = `${rock.type || 'N/A'} · ${rock.hardness || 'N/A'}`;

  const desc = document.createElement('p');
  desc.textContent = (rock.description || '').length > 120
    ? `${rock.description.substring(0, 120)}...`
    : (rock.description || '');

  info.appendChild(title);
  info.appendChild(meta);
  info.appendChild(desc);

  card.appendChild(img);
  card.appendChild(info);

  // allow inner button interactions if you add them later
  card.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    openRockModal(rock);
  });

  // keyboard support
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openRockModal(rock);
    }
  });

  return card;
}

function showAllRocks(allRocksList, inputView, allRocksView, totalCountEl) {
  if (!allRocksList || !allRocksView || !inputView) {
    console.error('showAllRocks: missing DOM nodes');
    return;
  }

  // hide other views
  inputView.classList.add('hidden');
  document.getElementById('results-view')?.classList.add('hidden');
  document.getElementById('final-view')?.classList.add('hidden');

  // show all rocks view
  allRocksView.classList.remove('hidden');

  // populate list
  allRocksList.innerHTML = '';
  rocks.forEach((rock) => {
    const card = createRockCard(rock);
    allRocksList.appendChild(card);
  });

  // update count if present
  if (totalCountEl) {
    totalCountEl.textContent = `Total Rocks in Database to search through: ${rocks.length}`;
  }

  // scroll to top for consistent UX
  allRocksView.scrollTop = 0;
}

function backToHome(allRocksView, inputView) {
  allRocksView.classList.add('hidden');
  inputView.classList.remove('hidden');
}

function init() {
  console.log('allRocks.js init — rocks:', Array.isArray(rocks) ? rocks.length : 'undefined');

  const inputView = document.getElementById('input-view');
  const allRocksView = document.getElementById('all-rocks-view');
  const allRocksList = document.getElementById('all-rocks-list');
  const showRocksBtn = document.getElementById('show-rocks-btn');
  const backBtn = document.getElementById('back-from-all');
  const totalCountEl = document.querySelector('.all-rocks-header h4');

  if (!allRocksList) {
    console.error('allRocks.js: #all-rocks-list not found');
    return;
  }

  // attach listeners
  if (showRocksBtn) {
    showRocksBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showAllRocks(allRocksList, inputView, allRocksView, totalCountEl);
    });
    console.log('allRocks: showRocksBtn listener attached');
  } else {
    console.warn('allRocks: show-rocks-btn not found');
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => backToHome(allRocksView, inputView));
    console.log('allRocks: back-from-all listener attached');
  } else {
    console.warn('allRocks: back-from-all not found');
  }

  // Optional: populate immediately if the view is already visible
  // if (!allRocksView.classList.contains('hidden')) {
  //   showAllRocks(allRocksList, inputView, allRocksView, totalCountEl);
  // }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
