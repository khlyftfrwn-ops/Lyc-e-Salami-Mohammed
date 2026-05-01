function showSection(id) {
    // إخفاء كل الأقسام
    let sections = document.querySelectorAll(".section");
    sections.forEach(sec => {
        sec.style.display = "none";
    });

    // إظهار القسم المطلوب
    document.getElementById(id).style.display = "block";
}

function goHome() {
    let sections = document.querySelectorAll(".section");
    sections.forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById("home").style.display = "block";
}