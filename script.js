const WHATSAPP_NUMBER = "963991468231";

const menuData = {
    cake: {
        title: "قسم الكيك",
        items: [
            { id: "c1", name: "كيك بالشوكولا", desc: "كيك شوكولا غني وهش" },
            { id: "c2", name: "كيك فولكانو شوكولا", desc: "كيك بقلب شوكولا سائلة دافئة" },
            { id: "c3", name: "كيك بالليمون", desc: "نكهة الليمون المنعشة والطرية" },
            { id: "c4", name: "كيك بالتفاح مع القرفة", desc: "مزيج التفاح المكرمل والقرفة الفاخرة" },
            { id: "c5", name: "كيك الريد فيلفيت", desc: "كيك مخملي أحمر مع كريمة الجبن الناعمة" },
            { id: "c6", name: "كيك الفستق الحلبي", desc: "كيك إسفنجي غني بكريمة البستاشيو" },
            { id: "c7", name: "كيك التيراميسو", desc: "طبقات بنكهة القهوة الفاخرة والكريمة" }
        ]
    },
    chocolate: {
        title: "قسم الشوكولا المحشية",
        items: [
            { id: "ch1", name: "شوكولا باللوتس", desc: "حشوة زبدة وبسكويت اللوتس" },
            { id: "ch2", name: "شوكولا بالكندر", desc: "حشوة كريمة البندق والحليب" },
            { id: "ch3", name: "شوكولا بالبستاشيو", desc: "كريمة الفستق الحلبي الفاخرة" },
            { id: "ch4", name: "شوكولا دبي (كنافة وبستاشيو)", desc: "كنافة محمصة مقرمشة مع الفستق" },
            { id: "ch5", name: "شوكولا بحشوة كريمية بيضاء", desc: "كريمة بيضاء ناعمة وغنية" },
            { id: "ch6", name: "شوكولا بالمكسرات", desc: "تشكيلة مكسرات محمصة ومقرمشة" },
            { id: "ch7", name: "شوكولا بالكراميل", desc: "كراميل ناعم يذوب في الفم" },
            { id: "ch8", name: "شوكولا داكنة بالقهوة", desc: "شوكولا فاخرة بحشوة الإسبريسو الغنية" },
            { id: "ch9", name: "شوكولا بالبندق المقرمش", desc: "كريمة برالين البندق مع رقائق الويفر" },
            { id: "ch10", name: "شوكولا بالتوت البري", desc: "حشوة التوت المنعشة المتوازنة مع الشوكولا" }
        ]
    },
    pastries: {
        title: "قسم المعجنات",
        items: [
            { id: "p1", name: "كرواسون محشي شوكولا", desc: "عجينة هشة مورقة بحشوة الشوكولا الفاخرة" },
            { id: "p2", name: "كرواسون بالبستاشيو", desc: "محشي بكريمة الفستق الحلبي الغنية" },
            { id: "p3", name: "سينابون رول بالقرفة", desc: "لفائف القرفة الطرية مع صوص الكريمة" }
        ]
    },
    cookies: {
        title: "قسم الكوكيز",
        items: [
            { id: "ck1", name: "كوكيز قطع الشوكولا الكلاسيكي", desc: "طري من الداخل ومقرمش الأطراف بقطع الشوكولا" },
            { id: "ck2", name: "كوكيز الدبل شوكولا", desc: "عجينة الكاكاو الغنية مع شوكولا ذائبة" },
            { id: "ck3", name: "كوكيز اللوتس والكراميل", desc: "محشي بزبدة اللوتس ولمسة كراميل دافئة" }
        ]
    }
};

let cart = {};

function openCategory(catKey, cardEl) {
    if (cardEl) {
        cardEl.classList.remove('card-pressed');
        void cardEl.offsetWidth;
        cardEl.classList.add('card-pressed');
    }

    setTimeout(() => {
        const category = menuData[catKey];
        document.getElementById('modal-title').innerText = category.title;
        const container = document.getElementById('modal-items');
        container.innerHTML = '';

        if (!category || category.items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-msg';
            empty.textContent = 'سيتم إضافة أصناف هذا القسم قريباً... ترقبونا!';
            container.appendChild(empty);
        } else {
            category.items.forEach((item, index) => {
                const row = document.createElement('div');
                row.className = 'item-row cascade-item';
                row.style.animationDelay = `${index * 0.06}s`;

                const infoDiv = document.createElement('div');
                infoDiv.className = 'item-info';

                const h4 = document.createElement('h4');
                h4.textContent = item.name;

                const span = document.createElement('span');
                span.textContent = item.desc;

                infoDiv.appendChild(h4);
                infoDiv.appendChild(span);

                const actionBar = document.createElement('div');
                actionBar.className = 'item-action-bar';

                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'add-btn';
                btn.textContent = '+ أضف للصندوق';

                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    addToCart(item.id, item.name);
                    btn.textContent = 'أُضيف للصندوق ✓';
                    btn.classList.add('added');
                    setTimeout(() => {
                        btn.textContent = '+ أضف للصندوق';
                        btn.classList.remove('added');
                    }, 900);
                });

                actionBar.appendChild(btn);
                row.appendChild(infoDiv);
                row.appendChild(actionBar);
                container.appendChild(row);
            });
        }

        document.getElementById('category-modal').classList.add('active');
    }, 150);
}

function addToCart(id, name) {
    if (cart[id]) {
        cart[id].qty += 1;
    } else {
        cart[id] = { name: name, qty: 1 };
    }
    updateCartBadge();
}

function updateCartBadge() {
    const total = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').textContent = total;
}

function openCart() {
    const container = document.getElementById('cart-items');
    const waBtn = document.getElementById('send-wa-btn');
    container.innerHTML = '';

    const keys = Object.keys(cart);
    if (keys.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-msg';
        empty.textContent = 'صندوق حلوياتك فارغ حالياً. اختر من الأقسام لإضافة ما تشتهيه!';
        container.appendChild(empty);
        waBtn.style.display = 'none';
    } else {
        waBtn.style.display = 'flex';
        keys.forEach((id, index) => {
            const item = cart[id];
            const row = document.createElement('div');
            row.className = 'item-row cart-item-row cascade-item';
            row.style.animationDelay = `${index * 0.06}s`;

            const infoDiv = document.createElement('div');
            infoDiv.className = 'item-info';
            const h4 = document.createElement('h4');
            h4.textContent = item.name;
            infoDiv.appendChild(h4);

            const qtyDiv = document.createElement('div');
            qtyDiv.className = 'qty-controls';

            const minusBtn = document.createElement('button');
            minusBtn.type = 'button';
            minusBtn.className = 'qty-btn';
            minusBtn.textContent = '-';
            minusBtn.addEventListener('click', () => changeQty(id, -1));

            const qtySpan = document.createElement('span');
            qtySpan.textContent = item.qty;

            const plusBtn = document.createElement('button');
            plusBtn.type = 'button';
            plusBtn.className = 'qty-btn';
            plusBtn.textContent = '+';
            plusBtn.addEventListener('click', () => changeQty(id, 1));

            qtyDiv.appendChild(minusBtn);
            qtyDiv.appendChild(qtySpan);
            qtyDiv.appendChild(plusBtn);

            row.appendChild(infoDiv);
            row.appendChild(qtyDiv);
            container.appendChild(row);
        });
    }

    document.getElementById('cart-modal').classList.add('active');
}

function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) {
        delete cart[id];
    }
    updateCartBadge();
    openCart();
}

function sendWhatsApp() {
    let message = "مرحباً أماريو، أود طلب تحضير الحلويات التالية:\n\n";
    Object.values(cart).forEach((item, index) => {
        message += `${index + 1}. ${item.name} (الكمية: ${item.qty})\n`;
    });
    message += "\nيرجى تأكيد الطلب وإعلامي بالتكلفة وموعد الجهوزية.";

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.querySelectorAll('.card').forEach(c => c.classList.remove('card-pressed'));
}

function closeModalOnBg(event, modalId) {
    if (event.target.id === modalId) {
        closeModal(modalId);
    }
                     }
