'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. アコーディオン開閉処理（ECOSYSTEM / 生態系）
     ========================================================================== */
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // 他の項目を閉じる
      accordionItems.forEach((otherItem) => {
        otherItem.classList.remove('is-open');
        const otherTrigger = otherItem.querySelector('.accordion-trigger');
        if (otherTrigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      // クリックした項目が閉じていれば開く
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ==========================================================================
     2. 時代切り替えスライダー（HISTORY / 進化の歴史）
     ========================================================================== */
  const eraData = [
    {
      name: 'ANCIENT',
      img: 'images/0110-ancient.png',
      width: 375,
      height: 395,
      alt: 'ANCIENT 古代の進化ビジュアル',
      desc: '私は、幼い頃からペンギンは飛ばない鳥だと教わってきた。それは世界の常識だ。だが、目の前に起きている現実は、いとも容易くその事実を否定している。何故なら、今、私の目の前で、ペンギンが空を飛んでいるのだ！本当だ、信じてくれ！…体色や骨格はコウテイペンギンに近いようだ、彼らが飛行能力を得たのは生息する氷上の減少が原因と見られる。飛行能力はそれほど高くなさそうだが、氷の少ない期間に移動する分には十分だろう。我々の常識を改める必要がありそうだな…。空飛ぶペンギン…テンテイペンギンとでも名付けよう。'
    },
    {
      name: '2027',
      img: 'images/0110-2027.png',
      width: 375,
      height: 395,
      alt: '2027 過去の進化ビジュアル',
      desc: '現代の熱帯地域に広く分布し、豊かな森林生態系の中で安定した個体数を維持している。鋭い視覚と嗅覚を持ち、夜間に果実や花蜜を効率よく見つけ出す。'
    },
    {
      name: 'FUTURE',
      img: 'images/0110-future.png',
      width: 387,
      height: 395,
      alt: 'FUTURE 未来の進化ビジュアル',
      desc: '気候変動や都市環境の変化に適応し、地上での歩行や木登りに特化した四肢とコンパクトな翼を備えた未来の姿。地上と樹上の両方で活動できる能力を持つ。'
    }
  ];

  let currentEraIndex = 0;

  const historyEraImg = document.getElementById('historyCardImg') || document.getElementById('historyEraImg');
  const eraYearDisplay = document.getElementById('eraYearDisplay');
  const historyDescription = document.getElementById('historyDescription');
  const prevEraBtn = document.getElementById('prevEraBtn');
  const nextEraBtn = document.getElementById('nextEraBtn');

  function updateEra(index) {
    const data = eraData[index];
    if (historyEraImg) {
      historyEraImg.src = data.img;
      historyEraImg.alt = data.alt;
      historyEraImg.width = data.width || 375;
      historyEraImg.height = data.height || 395;
      historyEraImg.classList.toggle('history-era-img--future', data.name === 'FUTURE');
    }
    if (eraYearDisplay) {
      eraYearDisplay.textContent = data.name;
    }
    if (historyDescription) {
      historyDescription.textContent = data.desc;
    }
  }

  if (prevEraBtn) {
    prevEraBtn.addEventListener('click', () => {
      currentEraIndex = (currentEraIndex - 1 + eraData.length) % eraData.length;
      updateEra(currentEraIndex);
    });
  }

  if (nextEraBtn) {
    nextEraBtn.addEventListener('click', () => {
      currentEraIndex = (currentEraIndex + 1) % eraData.length;
      updateEra(currentEraIndex);
    });
  }



  const sliderContainer = document.querySelector('.slider-container');
const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;
const totalSlides = slides.length;
let autoSlideInterval;

// 指定したインデックスのスライドに移動する関数
function updateSlider(index) {
  if (index >= totalSlides) {
    currentIndex = 0;
  } else if (index < 0) {
    currentIndex = totalSlides - 1;
  } else {
    currentIndex = index;
  }

  // 画像を横にずらす（0枚目: 0px, 1枚目: -375px, 2枚目: -750px）
  track.style.transform = `translateX(-${currentIndex * 375}px)`;

  // ドットのactiveクラスを更新
  dots.forEach((dot) => dot.classList.remove('active'));
  dots[currentIndex].classList.add('active');
}

// 自動スライドの開始・リセット（4秒間隔）
function startAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(() => {
    updateSlider(currentIndex + 1);
  }, 4000);
}

// 「次へ」ボタン
nextBtn.addEventListener('click', () => {
  updateSlider(currentIndex + 1);
  startAutoSlide();
});

// 「前へ」ボタン
prevBtn.addEventListener('click', () => {
  updateSlider(currentIndex - 1);
  startAutoSlide();
});

// ドットクリック時
dots.forEach((dot) => {
  dot.addEventListener('click', (e) => {
    const index = Number(e.target.dataset.index);
    updateSlider(index);
    startAutoSlide();
  });
});

// スマホのタッチスワイプ操作に対応
let touchStartX = 0;
let touchEndX = 0;
const swipeThreshold = 40; // スワイプ判定のしきい値(px)

sliderContainer.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

sliderContainer.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // 左にスワイプ → 次へ
      updateSlider(currentIndex + 1);
    } else {
      // 右にスワイプ → 前へ
      updateSlider(currentIndex - 1);
    }
    startAutoSlide();
  }
}, { passive: true });

// 初期化：自動スライド開始
startAutoSlide();






  /* ==========================================================================
     3. 共通モーダル（くわしく見る・調査員記録シート）開閉処理
     ========================================================================== */
  const infoModal = document.getElementById('infoModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const openHistoryDetailBtn = document.getElementById('openHistoryDetailBtn');
  const recordRedSheet = document.querySelector('.record-red-sheet');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openInfoModal(title, body) {
    if (!infoModal) return;
    if (modalTitle && title) modalTitle.textContent = title;
    if (modalBody && body) modalBody.textContent = body;
    infoModal.removeAttribute('hidden');
  }

  function closeInfoModal() {
    if (!infoModal) return;
    infoModal.setAttribute('hidden', '');
  }

  // 「くわしく見る」ボタンをタップした時
  if (openHistoryDetailBtn) {
    openHistoryDetailBtn.addEventListener('click', () => {
      const currentEra = eraData[currentEraIndex];
      openInfoModal(
        `${currentEra.name} の進化について`,
        currentEra.desc
      );
    });
  }

  // 「調査員記録」の 0110-record.png（.record-red-sheet）をタップした時
  if (recordRedSheet) {
    recordRedSheet.style.cursor = 'pointer';
    recordRedSheet.addEventListener('click', () => {
      const currentEra = eraData[currentEraIndex];
      openInfoModal(
        `調査員記録`,
        currentEra.desc
      );
    });
  }

  // 閉じるボタンをタップした時
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeInfoModal);
  }

  // モーダルの外側の暗い背景をタップした時も閉じる
  if (infoModal) {
    infoModal.addEventListener('click', (e) => {
      if (e.target === infoModal) {
        closeInfoModal();
      }
    });
  }
});