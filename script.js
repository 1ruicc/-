// 等待 HTML 載入完成
document.addEventListener('DOMContentLoaded', () => {
    
    // 獲取所有需要的元素
    const moodTitle = document.getElementById('moodTitle');
    const colorBox = document.getElementById('colorBox');
    const moodEmoji = document.getElementById('moodEmoji');
    const happyBtn = document.getElementById('happyBtn');
    const sadBtn = document.getElementById('sadBtn');
    const resetBtn = document.getElementById('resetBtn');

    // 開心功能
    happyBtn.onclick = function() {
        console.log("切換到開心");
        moodTitle.innerText = "太棒了！";
        moodEmoji.innerText = "😊";
        colorBox.style.backgroundColor = "#FFF9C4";
    };

    // 憂鬱功能
    sadBtn.onclick = function() {
        console.log("切換到憂鬱");
        moodTitle.innerText = "抱一個...";
        moodEmoji.innerText = "🥺";
        colorBox.style.backgroundColor = "#BBDEFB";
    };

    // 重置功能
    resetBtn.onclick = function() {
        console.log("恢復原狀");
        moodTitle.innerText = "今天心情如何？";
        moodEmoji.innerText = "😶";
        colorBox.style.backgroundColor = "#eeeeee";
    };
});