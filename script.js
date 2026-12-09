const heroSection = document.getElementById('box17');
let heroOpeningTimer = null;

function triggerHeroOpening() {
    clearTimeout(heroOpeningTimer);
    heroSection.classList.remove('stage-open');
    void heroSection.offsetWidth;

    heroOpeningTimer = setTimeout(() => {
        heroSection.classList.add('stage-open');
        runHeroLetters();
    }, 650);
}

function runHeroLetters() {
    const blocks = document.querySelectorAll('.box29');
    let idx = 0;

    blocks.forEach((block) => {
        const raw = block.textContent.trim();
        block.textContent = '';

        for (let i = 0; i < raw.length; i++) {
            const span = document.createElement('span');
            span.className = 'letter-rise';
            span.textContent = raw[i] === ' ' ? '\u00A0' : raw[i];
            span.style.animationDelay = `${0.25 + idx * 0.03}s`;
            block.appendChild(span);
            idx++;
        }
    });
}

window.addEventListener('load', () => {
    const loader = document.getElementById('box1');
    setTimeout(() => {
        loader.classList.add('hide');
        triggerHeroOpening();
    }, 850);
});

document.getElementById('box33').addEventListener('click', () => {
    triggerHeroOpening();
});

const wordLeft = document.getElementById('box19');
const wordRight = document.getElementById('box20');
const bgIds = ['box38', 'box49', 'box79', 'box103', 'box125', 'box141', 'box153', 'box163', 'box175', 'box196'];
const secBgs = bgIds.map((id) => document.getElementById(id));
const progressBar = document.getElementById('box6');

window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(sy / total) * 100}%`;

    if (heroSection.classList.contains('stage-open') && wordLeft && wordRight) {
        const extraX = sy * 0.35;
        const extraRot = sy * 0.015;
        wordLeft.style.transform = `translateX(calc(-23vw - ${extraX}px)) rotate(calc(-14deg - ${extraRot}deg))`;
        wordRight.style.transform = `translateX(calc(23vw + ${extraX}px)) rotate(calc(14deg + ${extraRot}deg))`;
    }

    secBgs.forEach((el, i) => {
        if (el) {
            const offset = el.parentElement.getBoundingClientRect().top * 0.25;
            const dir = i % 2 === 0 ? 1 : -1;
            el.style.transform = `translateX(${offset * dir}px) rotate(${offset * 0.02 * dir}deg)`;
        }
    });

    document.querySelectorAll('.box44.visible, .box58.visible, .box83.visible, .box107.visible, .box131.visible, .box145.visible, .box167.visible, .box200.visible').forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const centerDist = (rect.top + rect.height * 0.5 - window.innerHeight * 0.5) / window.innerHeight;
        const tiltY = Math.max(-7, Math.min(7, centerDist * (idx % 2 === 0 ? 11 : -11)));
        const liftY = Math.max(-10, Math.min(10, centerDist * -14));
        card.style.transform = `perspective(900px) translateY(${liftY.toFixed(1)}px) rotateY(${tiltY.toFixed(1)}deg)`;
    });
});

function buttonLoading(btn, done) {
    if (btn.dataset.busy === 'true') return;
    btn.dataset.busy = 'true';
    const prev = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';

    setTimeout(() => {
        btn.innerHTML = prev;
        btn.dataset.busy = 'false';
        if (done) done();
    }, 2200);
}

const toastEl = document.getElementById('box243');
function notify(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

document.getElementById('box15').addEventListener('click', function () {
    buttonLoading(this, () => {
        notify('Yangi ish smenasi ochildi');
    });
});

document.getElementById('box32').addEventListener('click', function () {
    buttonLoading(this, () => {
        document.getElementById('box48').scrollIntoView({ behavior: 'smooth' });
    });
});

document.querySelectorAll('.box149').forEach((btn) => {
    btn.addEventListener('click', function () {
        const pkg = this.dataset.pkg;
        buttonLoading(this, () => {
            notify(`${pkg} so'rovi qabul qilindi`);
        });
    });
});

const roomsData = [
    {
        id: '1-Xona',
        code: 'ZAL-01',
        room: 'main',
        roomLabel: 'Asosiy Zal',
        status: 'busy',
        statusText: 'Band',
        guest: 'Azizbek Karimov',
        waiter: 'Sardor',
        seats: 4,
        enteredAt: '18:10',
        bookedFor: 'Bron qilinmagan',
        orders: [
            { name: 'Saffron Ribeye Steak', price: 54 },
            { name: 'Sparkling Alpine Water', price: 8 },
            { name: 'Mint Lime Lemonade', price: 11 }
        ]
    },
    {
        id: '2-Xona',
        code: 'ZAL-02',
        room: 'main',
        roomLabel: 'Asosiy Zal',
        status: 'free',
        statusText: "Bo'sh",
        guest: "Bo'sh xona",
        waiter: 'Biriktirilmagan',
        seats: 2,
        enteredAt: '-',
        bookedFor: 'Bron qilinmagan',
        orders: []
    },
    {
        id: '3-Xona',
        code: 'ZAL-03',
        room: 'main',
        roomLabel: 'Asosiy Zal',
        status: 'reserved',
        statusText: 'Bron',
        guest: 'Sherzod Valiyev',
        waiter: 'Sardor',
        seats: 4,
        enteredAt: 'Hali kirmagan',
        bookedFor: '20:00',
        orders: [
            { name: 'Still Spring Water', price: 6 }
        ]
    },
    {
        id: '4-Xona',
        code: 'VIP-04',
        room: 'vip',
        roomLabel: 'VIP Xona',
        status: 'busy',
        statusText: 'Band',
        guest: 'Jasur Mahmudov',
        waiter: 'Madina',
        seats: 6,
        enteredAt: '17:55',
        bookedFor: '17:45 ga bron',
        orders: [
            { name: 'Royal Mixed Grill', price: 72 },
            { name: 'Sparkling Alpine Water', price: 8 }
        ]
    },
    {
        id: '5-Xona',
        code: 'VIP-05',
        room: 'vip',
        roomLabel: 'VIP Xona',
        status: 'free',
        statusText: "Bo'sh",
        guest: "Bo'sh xona",
        waiter: 'Biriktirilmagan',
        seats: 8,
        enteredAt: '-',
        bookedFor: 'Bron qilinmagan',
        orders: []
    },
    {
        id: '6-Xona',
        code: 'TER-06',
        room: 'terrace',
        roomLabel: 'Terrasa',
        status: 'reserved',
        statusText: 'Bron',
        guest: 'Dilnoza Tursunova',
        waiter: 'Jasur',
        seats: 4,
        enteredAt: 'Hali kirmagan',
        bookedFor: '19:30',
        orders: [
            { name: 'Still Spring Water', price: 6 },
            { name: 'Mint Lime Lemonade', price: 11 }
        ]
    },
    {
        id: '7-Xona',
        code: 'TER-07',
        room: 'terrace',
        roomLabel: 'Terrasa',
        status: 'free',
        statusText: "Bo'sh",
        guest: "Bo'sh xona",
        waiter: 'Biriktirilmagan',
        seats: 6,
        enteredAt: '-',
        bookedFor: 'Bron qilinmagan',
        orders: []
    },
    {
        id: '8-Xona',
        code: 'OIL-08',
        room: 'family',
        roomLabel: 'Oilaviy Xona',
        status: 'busy',
        statusText: 'Band',
        guest: 'Oila: Alimovlar',
        waiter: 'Nilufar',
        seats: 6,
        enteredAt: '18:25',
        bookedFor: '18:15 ga bron',
        orders: [
            { name: 'Royal Mixed Grill', price: 72 },
            { name: 'Still Spring Water', price: 6 },
            { name: 'Velvet Pistachio Cake', price: 16 }
        ]
    },
    {
        id: '9-Xona',
        code: 'OIL-09',
        room: 'family',
        roomLabel: 'Oilaviy Xona',
        status: 'free',
        statusText: "Bo'sh",
        guest: "Bo'sh xona",
        waiter: 'Biriktirilmagan',
        seats: 8,
        enteredAt: '-',
        bookedFor: 'Bron qilinmagan',
        orders: []
    },
    {
        id: '10-Xona',
        code: 'VIP-10',
        room: 'vip',
        roomLabel: 'VIP Xona',
        status: 'busy',
        statusText: 'Band',
        guest: 'Rustam Abdullayev',
        waiter: 'Madina',
        seats: 10,
        enteredAt: '17:40',
        bookedFor: '17:30 ga bron',
        orders: [
            { name: 'Royal Mixed Grill', price: 72 },
            { name: 'Saffron Ribeye Steak', price: 54 },
            { name: 'Sparkling Alpine Water', price: 8 },
            { name: 'Velvet Pistachio Cake', price: 16 }
        ]
    }
];

let currentRoomFilter = 'all';
let selectedRoomId = null;

function getRoomSum(rm) {
    return rm.orders.reduce((sum, item) => sum + item.price, 0);
}

function updateActiveRoomCount() {
    const activeCount = roomsData.filter((r) => r.status !== 'free').length;
    const statEl = document.getElementById('stat_tables');
    if (statEl) statEl.textContent = `${activeCount} / ${roomsData.length}`;
}

function buildChairsHtml(count) {
    const half = Math.ceil(count / 2);
    let topHtml = '';
    let botHtml = '';
    for (let i = 0; i < half; i++) topHtml += '<span class="topdown-chair"></span>';
    for (let i = 0; i < count - half; i++) botHtml += '<span class="topdown-chair"></span>';
    return { topHtml, botHtml };
}

function renderRoomsGrid() {
    const grid = document.getElementById('box57');
    grid.innerHTML = '';

    const filtered = roomsData.filter((r) => currentRoomFilter === 'all' || r.room === currentRoomFilter);

    filtered.forEach((rm, idx) => {
        const sum = getRoomSum(rm);
        const card = document.createElement('div');
        card.className = `box58 ${rm.status} reveal`;
        card.style.transitionDelay = `${(idx % 2) * 0.08}s`;

        const chairs = buildChairsHtml(rm.seats);
        const eatenSummary = rm.orders.length > 0
            ? rm.orders.map((it) => `${it.name}`).join(', ')
            : "Hali taom buyurtma qilinmagan";

        const itemsHtml = rm.orders.length > 0
            ? rm.orders.map((it) => `<div class="table-mini-item"><span>${it.name}</span><strong>$${it.price.toFixed(2)}</strong></div>`).join('')
            : '<div class="table-mini-item"><span>Nima yegani: hali yo\'q</span><span>$0.00</span></div>';

        card.innerHTML = `
            <div>
                <div class="room-top-bar">
                    <span class="room-num-badge">${rm.id}</span>
                    <span class="box61">${rm.roomLabel} | ${rm.statusText}</span>
                </div>

                <div class="topdown-room-plan" data-open-plan="${rm.id}">
                    <div class="topdown-stage">
                        <div class="topdown-chairs-row">${chairs.topHtml}</div>
                        <div class="topdown-table-surface">
                            <span class="topdown-table-id">${rm.id} (${rm.code})</span>
                            <span class="topdown-table-seats">${rm.seats} ta stul | Mehmon: ${rm.guest}</span>
                        </div>
                        <div class="topdown-chairs-row">${chairs.botHtml}</div>
                    </div>
                    <div class="topdown-door">KIRISH ESHIGI</div>
                </div>

                <div class="room-info-chips">
                    <div class="room-chip">Stullar soni<strong>${rm.seats} ta stul</strong></div>
                    <div class="room-chip">Kirgan vaqti<strong>${rm.enteredAt}</strong></div>
                    <div class="room-chip">Bron vaqti<strong>${rm.bookedFor}</strong></div>
                    <div class="room-chip">Ofitsiant<strong>${rm.waiter}</strong></div>
                </div>

                <div class="table-mini-list">
                    <div class="table-mini-item"><span><strong>Nima yegani:</strong> ${eatenSummary}</span></div>
                    ${itemsHtml}
                </div>
            </div>

            <div class="table-card-bottom">
                <div class="box64">Xona Hisobi: $${sum.toFixed(2)}</div>
                <div class="box65">
                    <button class="box66" data-manage="${rm.id}" type="button">Batafsil va Taom</button>
                    <button class="box67" data-receipt="${rm.id}" type="button">Alohida Chek</button>
                </div>
            </div>
        `;

        grid.appendChild(card);
        revealObserver.observe(card);
    });

    grid.querySelectorAll('[data-open-plan]').forEach((planEl) => {
        planEl.addEventListener('click', function () {
            openRoomModal(this.dataset.openPlan);
        });
    });

    grid.querySelectorAll('[data-manage]').forEach((btn) => {
        btn.addEventListener('click', function () {
            openRoomModal(this.dataset.manage);
        });
    });

    grid.querySelectorAll('[data-receipt]').forEach((btn) => {
        btn.addEventListener('click', function () {
            openReceiptModal(this.dataset.receipt);
        });
    });

    updateActiveRoomCount();
}

document.querySelectorAll('.box53').forEach((tab) => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.box53').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        currentRoomFilter = tab.dataset.room;
        renderRoomsGrid();
    });
});

const roomModal = document.getElementById('box207');
const closeRoomModal = document.getElementById('box209');
const modalTitle = document.getElementById('box211');
const modalInfo = document.getElementById('box212');
const modalBadge = document.getElementById('box213');
const modalMetaGrid = document.getElementById('room_meta_grid');
const modalGuestInput = document.getElementById('box215');
const modalBookInput = document.getElementById('room_book_time');
const modalDishList = document.getElementById('box221');

function renderRoomMetaBoxes(rm) {
    const eatenText = rm.orders.length > 0 ? rm.orders.map((o) => o.name).join(', ') : "Hech narsa yeyilmagan";
    modalMetaGrid.innerHTML = `
        <div class="room-meta-box">Stullar soni<strong>${rm.seats} ta stul</strong></div>
        <div class="room-meta-box">Kirgan vaqti<strong>${rm.enteredAt}</strong></div>
        <div class="room-meta-box">Bron qilingan vaqt<strong>${rm.bookedFor}</strong></div>
        <div class="room-meta-box">Nima yegani<strong>${eatenText}</strong></div>
    `;
}

function renderRoomModalDishes(rm) {
    if (rm.orders.length === 0) {
        modalDishList.innerHTML = '<div class="table-dish-row"><span>Bu xonada hali taom yoki suv buyurtma qilinmagan</span></div>';
        return;
    }

    modalDishList.innerHTML = '';
    rm.orders.forEach((dish, i) => {
        const row = document.createElement('div');
        row.className = 'table-dish-row';
        row.innerHTML = `
            <span>${dish.name}</span>
            <div>
                <strong>$${dish.price.toFixed(2)}</strong>
                <button class="table-dish-del" data-del-idx="${i}" type="button">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
        modalDishList.appendChild(row);
    });

    modalDishList.querySelectorAll('[data-del-idx]').forEach((delBtn) => {
        delBtn.addEventListener('click', function () {
            rm.orders.splice(Number(this.dataset.delIdx), 1);
            renderRoomMetaBoxes(rm);
            renderRoomModalDishes(rm);
            renderRoomsGrid();
        });
    });
}

function openRoomModal(roomId) {
    const rm = roomsData.find((item) => item.id === roomId);
    if (!rm) return;
    selectedRoomId = roomId;

    modalTitle.textContent = `${rm.id} (${rm.code}) — ${rm.roomLabel}`;
    modalInfo.textContent = `Mehmon: ${rm.guest} | Ofitsiant: ${rm.waiter} | Hisob: $${getRoomSum(rm).toFixed(2)}`;
    modalBadge.textContent = rm.statusText;
    modalGuestInput.value = rm.status === 'free' ? '' : rm.guest;
    modalBookInput.value = '';

    renderRoomMetaBoxes(rm);
    renderRoomModalDishes(rm);
    roomModal.classList.add('open');
}

closeRoomModal.addEventListener('click', () => {
    roomModal.classList.remove('open');
});

document.getElementById('box216').addEventListener('click', () => {
    const rm = roomsData.find((item) => item.id === selectedRoomId);
    if (!rm) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const guestVal = modalGuestInput.value.trim() || 'Mehmon';
    rm.guest = guestVal;
    rm.status = 'busy';
    rm.statusText = 'Band';
    rm.waiter = rm.waiter === 'Biriktirilmagan' ? 'Sardor' : rm.waiter;
    rm.enteredAt = `${hh}:${mm}`;
    modalBadge.textContent = 'Band';
    modalInfo.textContent = `Mehmon: ${rm.guest} | Ofitsiant: ${rm.waiter} | Hisob: $${getRoomSum(rm).toFixed(2)}`;
    renderRoomMetaBoxes(rm);
    renderRoomsGrid();
    notify(`${rm.id} ga ${guestVal} kirdi (${rm.enteredAt})`);
});

document.getElementById('room_book_btn').addEventListener('click', () => {
    const rm = roomsData.find((item) => item.id === selectedRoomId);
    if (!rm) return;
    const bookTime = modalBookInput.value.trim() || '20:00';
    rm.bookedFor = bookTime;
    if (rm.status === 'free') {
        rm.status = 'reserved';
        rm.statusText = 'Bron';
        rm.guest = modalGuestInput.value.trim() || 'Bron Mehmoni';
        rm.enteredAt = 'Hali kirmagan';
    }
    modalBadge.textContent = rm.statusText;
    renderRoomMetaBoxes(rm);
    renderRoomsGrid();
    notify(`${rm.id} ${bookTime} ga bron qilindi`);
});

document.getElementById('box220').addEventListener('click', () => {
    const rm = roomsData.find((item) => item.id === selectedRoomId);
    if (!rm) return;
    const selVal = document.getElementById('box219').value;
    const [dName, dPriceStr] = selVal.split('|');
    const dPrice = Number(dPriceStr);

    if (rm.status === 'free') {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        rm.status = 'busy';
        rm.statusText = 'Band';
        rm.guest = modalGuestInput.value.trim() || 'Yangi Mehmon';
        rm.enteredAt = `${hh}:${mm}`;
    }

    rm.orders.push({ name: dName, price: dPrice });
    modalInfo.textContent = `Mehmon: ${rm.guest} | Ofitsiant: ${rm.waiter} | Hisob: $${getRoomSum(rm).toFixed(2)}`;
    modalBadge.textContent = rm.statusText;
    renderRoomMetaBoxes(rm);
    renderRoomModalDishes(rm);
    renderRoomsGrid();
    notify(`${dName} ${rm.id} ga qo'shildi`);
});

document.getElementById('box224').addEventListener('click', () => {
    const rm = roomsData.find((item) => item.id === selectedRoomId);
    if (!rm) return;
    rm.status = 'free';
    rm.statusText = "Bo'sh";
    rm.guest = "Bo'sh xona";
    rm.waiter = 'Biriktirilmagan';
    rm.enteredAt = '-';
    rm.bookedFor = 'Bron qilinmagan';
    rm.orders = [];
    roomModal.classList.remove('open');
    renderRoomsGrid();
    notify(`${rm.id} bo'shatildi`);
});

const receiptModal = document.getElementById('box225');
const closeReceiptModal = document.getElementById('box227');
let receiptRoomId = null;

document.getElementById('box223').addEventListener('click', () => {
    if (selectedRoomId) {
        roomModal.classList.remove('open');
        openReceiptModal(selectedRoomId);
    }
});

function openReceiptModal(roomId) {
    const rm = roomsData.find((item) => item.id === roomId);
    if (!rm) return;
    receiptRoomId = roomId;

    const subtotal = getRoomSum(rm);
    const service = subtotal * 0.1;
    const total = subtotal + service;

    document.getElementById('rc_meta').textContent = `Xona: ${rm.id} (${rm.code}) | Ofitsiant: ${rm.waiter}`;
    document.getElementById('rc_guest').textContent = `Mehmon: ${rm.guest} | Kirgan: ${rm.enteredAt} | Bron: ${rm.bookedFor}`;

    const linesEl = document.getElementById('rc_lines');
    if (rm.orders.length === 0) {
        linesEl.innerHTML = '<div class="rc-item"><span>Buyurtmalar mavjud emas</span><span>$0.00</span></div>';
    } else {
        linesEl.innerHTML = rm.orders
            .map((o) => `<div class="rc-item"><span>${o.name}</span><strong>$${o.price.toFixed(2)}</strong></div>`)
            .join('');
    }

    document.getElementById('rc_subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('rc_service').textContent = `$${service.toFixed(2)}`;
    document.getElementById('rc_total').textContent = `$${total.toFixed(2)}`;

    receiptModal.classList.add('open');
}

closeReceiptModal.addEventListener('click', () => {
    receiptModal.classList.remove('open');
});

document.getElementById('rc_print_btn').addEventListener('click', () => {
    window.print();
});

document.querySelectorAll('.box89').forEach((btn) => {
    btn.addEventListener('click', function () {
        const card = this.closest('.box83');
        buttonLoading(this, () => {
            card.style.opacity = '0.5';
            this.textContent = 'Topshirildi';
            notify('Buyurtma ofitsiantga topshirildi');
        });
    });
});

const catTabs = document.querySelectorAll('.box129');
const menuCards = document.querySelectorAll('.box131');

catTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        catTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const cat = tab.dataset.cat;

        menuCards.forEach((card) => {
            card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'flex' : 'none';
        });
    });
});

const billDrawer = document.getElementById('box228');
const openBillBtn = document.getElementById('box13');
const closeBillBtn = document.getElementById('box231');
const billListEl = document.getElementById('box232');
const billCountEl = document.getElementById('box14');
const billTotalEl = document.getElementById('box236');

let billItems = [];

openBillBtn.addEventListener('click', () => {
    billDrawer.classList.add('open');
});

closeBillBtn.addEventListener('click', () => {
    billDrawer.classList.remove('open');
});

function updateBillUI() {
    billCountEl.textContent = billItems.length;
    if (billItems.length === 0) {
        billListEl.innerHTML = '<p class="box233">Hozircha hech narsa qo\'shilmagan</p>';
        billTotalEl.textContent = '$0.00';
        return;
    }

    let sum = 0;
    billListEl.innerHTML = '';
    billItems.forEach((item, idx) => {
        sum += item.price;
        const row = document.createElement('div');
        row.className = 'bill-item';
        row.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <div>$${item.price.toFixed(2)}</div>
            </div>
            <button type="button" data-i="${idx}" style="background:none;border:none;color:#e11d48;cursor:pointer;">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        billListEl.appendChild(row);
    });

    billTotalEl.textContent = `$${sum.toFixed(2)}`;
    billListEl.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', function () {
            billItems.splice(Number(this.dataset.i), 1);
            updateBillUI();
        });
    });
}

document.querySelectorAll('.box136').forEach((btn) => {
    btn.addEventListener('click', function () {
        const name = this.dataset.name;
        const price = Number(this.dataset.price);
        buttonLoading(this, () => {
            billItems.push({ name, price });
            updateBillUI();
            notify(`${name} chekka qo'shildi`);
        });
    });
});

let totalIncome = 2745;
let totalExpense = 680;

const incomeEl = document.getElementById('box181');
const expenseEl = document.getElementById('box183');
const netEl = document.getElementById('box185');
const txListEl = document.getElementById('box194');

function refreshCashflow() {
    incomeEl.textContent = `$${totalIncome.toFixed(2)}`;
    expenseEl.textContent = `$${totalExpense.toFixed(2)}`;
    netEl.textContent = `$${(totalIncome - totalExpense).toFixed(2)}`;
}

function addTransaction(type, title, amount) {
    if (type === 'income') {
        totalIncome += amount;
    } else {
        totalExpense += amount;
    }
    refreshCashflow();

    const row = document.createElement('div');
    row.className = `tx-row ${type}`;
    row.innerHTML = `
        <div>
            <strong>${title}</strong>
            <span>${type === 'income' ? 'Kirim' : 'Chiqim'} | Hozir</span>
        </div>
        <strong>${type === 'income' ? '+' : '-'}$${amount.toFixed(2)}</strong>
    `;
    txListEl.prepend(row);
}

document.getElementById('rc_pay_btn').addEventListener('click', function () {
    const rm = roomsData.find((item) => item.id === receiptRoomId);
    if (!rm) return;
    const subtotal = getRoomSum(rm);
    const total = subtotal + subtotal * 0.1;

    if (total <= 0) {
        notify('Chek summasi $0.00');
        return;
    }

    buttonLoading(this, () => {
        addTransaction('income', `${rm.id} (${rm.code}) Cheki (${rm.guest})`, total);
        rm.status = 'free';
        rm.statusText = "Bo'sh";
        rm.guest = "Bo'sh xona";
        rm.waiter = 'Biriktirilmagan';
        rm.enteredAt = '-';
        rm.bookedFor = 'Bron qilinmagan';
        rm.orders = [];
        receiptModal.classList.remove('open');
        renderRoomsGrid();
        notify(`${rm.id} cheki yopildi va $${total.toFixed(2)} kirimga qo'shildi`);
    });
});

document.getElementById('box237').addEventListener('click', function () {
    if (billItems.length === 0) {
        notify('Chek bo\'sh');
        return;
    }
    const paidSum = billItems.reduce((acc, cur) => acc + cur.price, 0);
    buttonLoading(this, () => {
        addTransaction('income', 'Buyurtma To\'lovi', paidSum);
        billItems = [];
        updateBillUI();
        billDrawer.classList.remove('open');
        notify(`$${paidSum.toFixed(2)} kirim hisobiga yozildi`);
    });
});

document.getElementById('box188').addEventListener('submit', function (e) {
    e.preventDefault();
    const tType = document.getElementById('box189').value;
    const tDesc = document.getElementById('box190').value.trim();
    const tAmt = Number(document.getElementById('box191').value);
    const subBtn = document.getElementById('box192');

    if (!tDesc || tAmt <= 0) return;

    buttonLoading(subBtn, () => {
        addTransaction(tType, tDesc, tAmt);
        this.reset();
        notify('Operatsiya muvaffaqiyatli qo\'shildi');
    });
});

const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

revealEls.forEach((el) => revealObserver.observe(el));

renderRoomsGrid();