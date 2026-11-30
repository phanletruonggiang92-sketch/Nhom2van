// 1. Show today's date in Vietnamese, e.g. "Thứ Sáu, 27 tháng 11, 2026"
const dateElement = document.getElementById("current-date");
const today = new Date();

const days = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

dateElement.textContent =
    days[today.getDay()] + ", " +
    today.getDate() + " tháng " +
    (today.getMonth() + 1) + ", " +
    today.getFullYear();

// 2. Open / close the menu on mobile
const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

menuToggle.addEventListener("click", function () {
    navList.classList.toggle("open");
});
