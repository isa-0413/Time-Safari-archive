document.addEventListener('DOMContentLoaded', () => {
  const viewport = document.getElementById('map-viewport');
  const panzoomEl = document.getElementById('panzoom-element');
  const mapImg = panzoomEl.querySelector('.map-image');
  const pinWrappers = document.querySelectorAll('.map-pin-wrapper');

  let panzoomInstance = null;
  // マップを大きくアップ＆見切れ状態で初期表示する倍率（2.6倍）
  const initialZoomFactor = 2.6;

  // 1. 画面(375px × 874px)いっぱいに画像をカバー配置するベースサイズ計算
  const fitMapToCoverViewport = () => {
    const vw = viewport.clientWidth || 375;
    const vh = viewport.clientHeight || 874;
    const imgW = mapImg.naturalWidth || 1024;
    const imgH = mapImg.naturalHeight || 1148;

    const scaleX = vw / imgW;
    const scaleY = vh / imgH;
    const coverScale = Math.max(scaleX, scaleY);

    const baseWidth = imgW * coverScale;
    const baseHeight = imgH * coverScale;

    panzoomEl.style.width = `${baseWidth}px`;
    panzoomEl.style.height = `${baseHeight}px`;

    return { vw, vh, baseWidth, baseHeight };
  };

  // 初期表示位置を計算
  const getInitialPosition = (vw, vh, baseWidth, baseHeight, scale) => {
    const scaledW = baseWidth * scale;
    const scaledH = baseHeight * scale;
    const startX = Math.max(vw - scaledW, -scaledW * 0.28);
    const startY = Math.max(vh - scaledH, -scaledH * 0.25);
    return { startX, startY };
  };

  // すべてのポップアップを閉じるヘルパー関数
  const closeAllPopups = () => {
    pinWrappers.forEach((wrapper) => {
      wrapper.classList.remove('is-open');
      const pinBtn = wrapper.querySelector('.map-pin');
      if (pinBtn) {
        pinBtn.setAttribute('aria-expanded', 'false');
      }
    });
  };

  // 2. マップの初期化処理
  const initMap = () => {
    if (panzoomInstance) return;
    const { vw, vh, baseWidth, baseHeight } = fitMapToCoverViewport();
    const { startX, startY } = getInitialPosition(vw, vh, baseWidth, baseHeight, initialZoomFactor);

    panzoomInstance = Panzoom(panzoomEl, {
      maxScale: 5.0,
      minScale: 1.0,
      startScale: initialZoomFactor,
      startX: startX,
      startY: startY,
      contain: 'outside',
      cursor: 'grab'
    });

    const updatePinScale = (scale) => {
      const adjustedInvScale = 1 / Math.pow(scale, 0.85);
      panzoomEl.style.setProperty('--inv-scale', adjustedInvScale);
    };
    updatePinScale(initialZoomFactor);

    panzoomEl.addEventListener('panzoomchange', (event) => {
      updatePinScale(event.detail.scale);
    });

    viewport.addEventListener('wheel', (event) => {
      event.preventDefault();
      panzoomInstance.zoomWithWheel(event);
    }, { passive: false });

    // ドラッグとタップの誤爆防止
    let isDragging = false;
    let startPointerX = 0;
    let startPointerY = 0;

    viewport.addEventListener('pointerdown', (e) => {
      isDragging = false;
      startPointerX = e.clientX;
      startPointerY = e.clientY;
    });

    viewport.addEventListener('pointermove', (e) => {
      const moveDistance = Math.hypot(e.clientX - startPointerX, e.clientY - startPointerY);
      if (moveDistance > 8) {
        isDragging = true;
      }
    });

    // 各ピンとポップアップのタップ制御
    pinWrappers.forEach((wrapper) => {
      const pinBtn = wrapper.querySelector('.map-pin');
      const popup = wrapper.querySelector('.pin-popup');

      if (pinBtn) {
        // Panzoomにイベントを奪われないようにpointerdownで伝播を止める
        pinBtn.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
        });

        pinBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const willOpen = !wrapper.classList.contains('is-open');
          closeAllPopups();
          if (willOpen) {
            wrapper.classList.add('is-open');
            pinBtn.setAttribute('aria-expanded', 'true');
          }
        });
      }

      if (popup) {
        popup.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
        });

        popup.addEventListener('click', (e) => {
          e.stopPropagation();
        });
      }
    });

    // マップ背景をタップしたらポップアップを閉じる
    viewport.addEventListener('click', () => {
      if (!isDragging) {
        closeAllPopups();
      }
    });
  };

  if (mapImg.complete && mapImg.naturalWidth > 0) {
    initMap();
  } else {
    mapImg.addEventListener('load', initMap);
    mapImg.addEventListener('error', initMap);
  }
});