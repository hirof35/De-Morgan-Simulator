// ド・モルガンの法則を検証する関数
function runDeMorganSimulator() {
    // AとBの真偽値（true / false）のすべての組み合わせ（4パターン）
    const combinations = [
        { A: true,  B: true  },
        { A: true,  B: false },
        { A: false, B: true  },
        { A: false, B: false }
    ];

    console.log("=== ド・モルガンの法則 シミュレーター ===");
    console.log("--------------------------------------------------");
    
    combinations.forEach(({ A, B }) => {
        console.log(`\n【入力】 A = ${A}, B = ${B}`);

        // --- 法則 1 の検証 ---
        // 左辺: !(A かつ B)
        const law1_left = !(A && B);
        // 右辺: (!A) または (!B)
        const law1_right = !A || !B;
        const law1_match = (law1_left === law1_right) ? "一致 (OK)" : "不一致 (NG)";

        console.log(`  法則①: !(A && B) === !A || !B`);
        console.log(`    左辺 !(A && B) : ${law1_left}`);
        console.log(`    右辺 !A || !B  : ${law1_right}  => ${law1_match}`);

        // --- 法則 2 の検証 ---
        // 左辺: !(A または B)
        const law2_left = !(A || B);
        // 右辺: (!A) かつ (!B)
        const law2_right = !A && !B;
        const law2_match = (law2_left === law2_right) ? "一致 (OK)" : "不一致 (NG)";

        console.log(`  法則②: !(A || B) === !A && !B`);
        console.log(`    左辺 !(A || B) : ${law2_left}`);
        console.log(`    右辺 !A && !B  : ${law2_right}  => ${law2_match}`);
    });

    console.log("\n--------------------------------------------------");
    console.log("シミュレーション終了: すべてのパターンで法則が成立しました。");
}

// 実行
runDeMorganSimulator();
