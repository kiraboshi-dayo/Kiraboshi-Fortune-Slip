drawButton.addEventListener('click', () => {

    // 既存のクラスを削除
    resultDisplay.className = '';
    document.body.className = '';

    // 表示テキストはクリアして、画像のみ表示する
    resultDisplay.textContent = '';

    // 画像要素を取得
    const resultImage = document.getElementById('resultImage');
    resultImage.style.display = 'none';
    resultImage.src = '';

    // 画像パターン（daikichi_1.PNG ～ daikichi_8.PNG）をランダムに選ぶ
    const imageIndex = Math.floor(Math.random() * 8) + 1;
    const daikichiSrc = `daikichi_${imageIndex}.PNG`;

    // 画像のみをランダム表示（テキストは表示しない）
    document.body.classList.add(`daikichi_${imageIndex}`);
    resultImage.src = daikichiSrc;
    resultImage.alt = `おみくじ画像（パターン${imageIndex}）`;
    // 選択したパターン番号を data 属性に保存（モーダル用）
    resultImage.dataset.pattern = imageIndex;
    resultImage.style.display = 'block';

    // ボタンの文言を「もういっかい引く」に変更
    const drawButton = document.getElementById('drawButton');
    if (drawButton) {
        drawButton.textContent = 'もういっかい引く';
        drawButton.setAttribute('aria-label', 'もういっかい引く');
    }

    // --- モーダル関連の処理 ---
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalClose = document.getElementById('modalClose');
    const modalSave = document.getElementById('modalSave');

    // 画像クリックでモーダルを開く
    resultImage.style.cursor = 'pointer';
    resultImage.addEventListener('click', () => {
        if (!resultImage.src) return;
        modalImage.src = resultImage.src;
        modalImage.alt = resultImage.alt;
        // 保存リンクをセット（ダウンロード名にパターン番号を付与）
        const idx = resultImage.dataset.pattern || '0';
        modalSave.href = resultImage.src;
        modalSave.download = `omikuji_daikichi_${idx}.PNG`;
        imageModal.setAttribute('aria-hidden', 'false');
        imageModal.classList.add('open');
    });

    // 閉じるボタン
    modalClose.addEventListener('click', () => {
        imageModal.classList.remove('open');
        imageModal.setAttribute('aria-hidden', 'true');
    });

    // モーダルのオーバーレイクリックで閉じる
    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            imageModal.classList.remove('open');
            imageModal.setAttribute('aria-hidden', 'true');
        }
    });

    // Escキーで閉じる
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            imageModal.classList.remove('open');
            imageModal.setAttribute('aria-hidden', 'true');
        }
    });

});