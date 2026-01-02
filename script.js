// キャッシュしておく要素参照
const drawButton = document.getElementById('drawButton');
const resultDisplay = document.getElementById('resultDisplay');
const resultImage = document.getElementById('resultImage');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const modalSave = document.getElementById('modalSave');
const loadingOverlay = document.getElementById('loadingOverlay');

// モーダルを開く処理（確実にアニメーションが発火するように RAF を使う）
function openModal() {
    if (!resultImage || !resultImage.src) return;
    modalImage.src = resultImage.src;
    modalImage.alt = resultImage.alt;
    const idx = resultImage.dataset.pattern || '0';
    modalSave.href = resultImage.src;
    modalSave.download = `omikuji_daikichi_${idx}.PNG`;
    if (!imageModal) return;
    imageModal.setAttribute('aria-hidden', 'false');
    // 一度クラスを確実にリセットしてから次フレームで add することで
    // トランジション/アニメーションの起点を明確にする
    imageModal.classList.remove('open');
    requestAnimationFrame(() => {
        imageModal.classList.add('open');
    });
}

function closeModal() {
    if (!imageModal) return;
    imageModal.classList.remove('open');
    imageModal.setAttribute('aria-hidden', 'true');
}

// 画像クリックは上書きで一度だけ登録（多重登録を防ぐ）
if (resultImage) {
    resultImage.style.cursor = 'pointer';
    resultImage.onclick = openModal;
}

if (modalClose) modalClose.onclick = closeModal;

if (imageModal) {
    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) closeModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// おみくじを引く処理
function showLoading() {
    if (!loadingOverlay) return;
    loadingOverlay.classList.add('show');
    loadingOverlay.setAttribute('aria-hidden', 'false');
}

function hideLoading() {
    if (!loadingOverlay) return;
    loadingOverlay.classList.remove('show');
    loadingOverlay.setAttribute('aria-hidden', 'true');
}

if (drawButton) {
    drawButton.addEventListener('click', () => {
        // 可愛いローディングを表示（短い遅延を挟んで結果を表示）
        showLoading();

        setTimeout(() => {
            // 既存のクラスを削除
            if (resultDisplay) resultDisplay.className = '';
            document.body.className = '';

            // 表示テキストはクリアして、画像のみ表示する
            if (resultDisplay) resultDisplay.textContent = '';

            if (resultImage) {
                resultImage.style.display = 'none';
                resultImage.src = '';
            }

            // 画像パターン（daikichi_1.PNG ～ daikichi_8.PNG）をランダムに選ぶ
            const imageIndex = Math.floor(Math.random() * 8) + 1;
            const daikichiSrc = `daikichi_${imageIndex}.PNG`;

            // 画像のみをランダム表示（テキストは表示しない）
            document.body.classList.add(`daikichi_${imageIndex}`);
            if (resultImage) {
                resultImage.src = daikichiSrc;
                resultImage.alt = `おみくじ画像（パターン${imageIndex}）`;
                // 選択したパターン番号を data 属性に保存（モーダル用）
                resultImage.dataset.pattern = imageIndex;
                resultImage.style.display = 'block';
            }

            // ボタンの文言を「もういっかい引く」に変更
            if (drawButton) {
                drawButton.textContent = 'もういっかい引く';
                drawButton.setAttribute('aria-label', 'もういっかい引く');
            }

            // ローディングを隠す
            hideLoading();
        }, 800); /* 800ms の可愛い待ち時間 */
    });
}