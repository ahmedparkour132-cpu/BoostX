/* ===================================
   BoostX Script
=================================== */

// شاشة التحميل

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(function () {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

        }, 1000);

    }

});

// شريط التقدم

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", function () {

    if (!progressBar) return;

    const scroll =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    progressBar.style.width =
        (scroll / height) * 100 + "%";

});

// ============================
// تغيير السعر
// ============================

const level = document.getElementById("level");
const pack = document.getElementById("package");
const price = document.getElementById("price");

function updatePrice() {

    let value = 50;

    if (level.value === "medium") {

        value =
            pack.value === "basic" ? 50 : 100;

    }

    if (level.value === "weak") {

        value =
            pack.value === "basic" ? 100 : 200;

    }

    if (level.value === "strong") {

        value =
            pack.value === "basic" ? 200 : 500;

    }

    price.innerHTML = value + " جنيه";

}

if (level && pack) {

    level.addEventListener("change", updatePrice);

    pack.addEventListener("change", updatePrice);

    updatePrice();

}

// ============================
// إرسال الطلب
// ============================

const orderBtn = document.getElementById("orderBtn");

if (orderBtn) {

    orderBtn.addEventListener("click", function () {

        const service =
            document.getElementById("service").value;

        const device =
            document.getElementById("device").value;

        const power =
            level.options[level.selectedIndex].text;

        const packageName =
            pack.options[pack.selectedIndex].text;

        const phone =
            document.getElementById("phone").value.trim();

        const paid =
            document.getElementById("paid").checked;

        if (phone === "") {

            alert("من فضلك اكتب رقم هاتفك.");

            return;

        }

        if (!paid) {

            alert("يرجى تأكيد تحويل المبلغ أولاً.");

            return;

        }

        const message =
`🎮 طلب جديد من BoostX

الخدمة:
${service}

نوع الجهاز:
${device}

قوة الجهاز:
${power}

الباقة:
${packageName}

السعر:
${price.innerText}

رقم العميل:
${phone}

✅ تم الدفع عبر Vodafone Cash`;

        const whatsapp =
            "https://wa.me/201028746108?text=" +
            encodeURIComponent(message);

        window.open(whatsapp, "_blank");

    });

}

// ============================
// ظهور الأقسام عند النزول
// ============================

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll("section").forEach(function (section) {

    section.classList.add("hidden");

    observer.observe(section);

});