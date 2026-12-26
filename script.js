// メニューボタンとナビゲーションを取得
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

// ボタンをクリックしたときの処理
navToggle.addEventListener("click", function() {

    const isOpen = siteNav.classList.toggle("is-open");

    navToggle.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        navToggle.textContent = "ナビを閉じる";
    } else {
        navToggle.textContent = "ナビを開く";
    }

});

// リンクをクリックしたらメニューを閉じる
const navLinks = siteNav.querySelectorAll("a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {
        siteNav.classList.remove("is-open");
        navToggle.textContent = "メニュー";
        navToggle.setAttribute("aria-expanded", "false");
    });

});