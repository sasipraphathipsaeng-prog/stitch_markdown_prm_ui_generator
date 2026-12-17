(() => {
  const announcementStyle = document.createElement('style');
  const isOrdersPage = location.pathname.endsWith('/orders.html');
  const isHomepage = location.pathname.includes('/Homepage/');
  if (isHomepage) document.documentElement.classList.add('kguhoo-homepage');
  const blinkRule = isHomepage ? '@keyframes kguhoo-announcement-blink{0%,100%{opacity:1}50%{opacity:.25}} header > div:first-child > * { animation:kguhoo-announcement-blink .75s ease-in-out infinite; }' : '';
  const homepagePalette = isHomepage ? 'html.kguhoo-homepage body { background:#fff1f5 !important; } html.kguhoo-homepage main { background:#fff1f5 !important; } html.kguhoo-homepage header > div:nth-child(2) { background:#eef1f3 !important; } html.kguhoo-homepage main > div > section { background-image:none !important; } html.kguhoo-homepage main > div > section:nth-of-type(odd) { background-color:#fff1f5 !important; } html.kguhoo-homepage main > div > section:nth-of-type(even) { background-color:#e5fffb !important; } html.kguhoo-homepage body > div:first-of-type { background:#e5fffb !important; } html.kguhoo-homepage footer { background:#e5fffb !important; margin-top:0 !important; }' : '';
  announcementStyle.textContent = `${isOrdersPage ? 'header > div:first-child { background-color: transparent !important; }' : 'header > div:first-child { background-color: #ef4444 !important; }'} ${homepagePalette} ${blinkRule} .queue-status-highlight { gap: .65rem !important; padding: .5rem .9rem !important; border-radius: 9999px; background: #fff1f2 !important; color: #b91c1c !important; font-size: .75rem !important; line-height: 1rem !important; font-weight: 800 !important; box-shadow: 0 2px 8px rgba(185,28,28,.14); } .queue-status-highlight > span:first-child { width: .7rem !important; height: .7rem !important; flex: 0 0 auto; } nav[data-active-classes] a[aria-current="page"] { font-size: 1.125rem !important; line-height: 1.5rem !important; transform: scale(1.06); transform-origin: center; }`;
  document.head.appendChild(announcementStyle);

  const buttonHoverStyle = document.createElement('style');
  buttonHoverStyle.textContent = '.animate-pulse, .animate-ping { animation-duration: .75s !important; } button:not(:disabled), a[role="button"], a[class*="bg-"] { transition: transform 160ms ease; } button:not(:disabled):hover:not(:active), a[role="button"]:hover:not(:active), a[class*="bg-"]:hover:not(:active) { transform: scale(1.04); }';
  document.head.appendChild(buttonHoverStyle);

  window.addEventListener('DOMContentLoaded', () => {
    const removedAnnouncement = [...document.querySelectorAll('span')]
      .find((item) => item.textContent.includes('Handmade wax-cord with mic in every piece'));
    removedAnnouncement?.closest('div.flex.items-center.gap-space-md')?.remove();

    const brandName = [...document.querySelectorAll('header span')]
      .find((item) => item.textContent.trim() === 'KGU HOO');
    if (brandName && !brandName.closest('a[data-brand-home]')) {
      const homeLink = document.createElement('a');
      homeLink.href = location.pathname.includes('/Homepage/') ? 'code.html' : '../Homepage/code.html';
      homeLink.dataset.brandHome = 'true';
      homeLink.className = 'flex items-center';
      brandName.parentElement.insertBefore(homeLink, brandName);
      homeLink.appendChild(brandName);
    }

    setTimeout(() => {
      const profileImage = document.querySelector('img[alt="Profile"]');
      const accountMenu = profileImage?.parentElement?.querySelector('.absolute.right-0');
      if (!accountMenu || accountMenu.dataset.accountMenuEnhanced) return;
      accountMenu.dataset.accountMenuEnhanced = 'true';
      const ordersPath = location.pathname.endsWith('/account/orders.html') ? 'orders.html' : '../account/orders.html';
      accountMenu.insertAdjacentHTML('afterbegin', `<div class="mb-1 border-b border-slate-100 px-3 pb-2"><div class="text-base font-extrabold text-slate-900">บัญชี</div><div class="mt-2 flex flex-col gap-1"><button type="button" data-account-action="profile" class="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-semibold text-slate-600 hover:bg-slate-50"><span class="material-symbols-outlined text-lg">person</span><span>โปรไฟล์</span></button><a href="${ordersPath}" data-account-action="orders" class="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-semibold text-slate-600 hover:bg-slate-50"><span class="material-symbols-outlined text-lg">receipt_long</span><span>คำสั่งซื้อ</span></a></div></div>`);
      accountMenu.querySelector('[data-account-action="profile"]')?.addEventListener('click', () => {
        accountMenu.querySelector('.login-button')?.click();
      });
    }, 0);

    const paymentForm = document.getElementById('slip-upload-form');
    paymentForm?.removeAttribute('onsubmit');
    paymentForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      const cart = JSON.parse(localStorage.getItem('kguhooCart') || '[]');
      const orderId = document.querySelector('header + main span.font-label-md.font-bold')?.textContent.trim() || `KGU-${Date.now()}`;
      const totalText = [...document.querySelectorAll('span')].find((item) => item.textContent.includes('331.00'))?.textContent || '';
      const orders = JSON.parse(localStorage.getItem('kguhooOrders') || '[]');
      if (!orders.some((order) => order.id === orderId)) {
        orders.unshift({ id: orderId, status: 'ชำระเงินแล้ว', createdAt: new Date().toISOString(), total: totalText || 'รอตรวจสอบ', items: cart });
        localStorage.setItem('kguhooOrders', JSON.stringify(orders));
      }
      let successModal = document.getElementById('kguhoo-order-success-modal');
      if (!successModal) {
        const successStyle = document.createElement('style');
        successStyle.textContent = '@keyframes kguhoo-check-pop{0%{transform:scale(0);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}} @keyframes kguhoo-draw-check{0%{stroke-dashoffset:48}100%{stroke-dashoffset:0}}';
        document.head.appendChild(successStyle);
        successModal = document.createElement('div');
        successModal.id = 'kguhoo-order-success-modal';
        successModal.className = 'hidden fixed inset-0 z-[120] items-center justify-center p-4';
        successModal.innerHTML = '<div class="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"></div><section role="dialog" aria-modal="true" aria-labelledby="order-success-title" class="relative w-full max-w-sm rounded-3xl bg-white px-7 py-8 text-center shadow-2xl"><div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600" style="animation:kguhoo-check-pop .55s ease-out both"><svg class="h-12 w-12" viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="3" opacity=".25"></circle><path d="M14 25l7 7 14-15" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="48" stroke-dashoffset="48" style="animation:kguhoo-draw-check .55s .2s ease-out forwards"></path></svg></div><h2 id="order-success-title" class="mt-5 text-2xl font-extrabold text-slate-900">ยืนยันคำสั่งซื้อเรียบร้อยแล้ว</h2><p class="mt-2 text-sm leading-6 text-slate-500">ระบบได้รับข้อมูลการแจ้งโอนเงินแล้ว ทีมงานจะตรวจสอบและแจ้งสถานะให้ทราบค่ะ</p><button type="button" data-success-close class="mt-6 w-full rounded-full bg-[#00CED1] px-4 py-3 font-bold text-white transition hover:bg-[#00b7ba]">เรียบร้อย</button></section>';
        document.body.appendChild(successModal);
        successModal.addEventListener('click', (clickEvent) => {
          if (clickEvent.target.closest('[data-success-close]')) {
            successModal.classList.add('hidden');
            successModal.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
          }
        });
      }
      successModal.classList.remove('hidden');
      successModal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    });

    if (location.pathname.includes('/cordcraft_payment/')) {
      const qrSource = document.querySelector('svg[viewBox="0 0 200 200"]');
      if (qrSource && !document.getElementById('kguhoo-payment-qr-modal')) {
        const qrModal = document.createElement('div');
        qrModal.id = 'kguhoo-payment-qr-modal';
        qrModal.className = 'hidden fixed inset-0 z-[110] items-center justify-center p-4';
        qrModal.innerHTML = `<div class="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" data-qr-close></div><section role="dialog" aria-modal="true" aria-labelledby="payment-qr-title" class="relative w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl"><button type="button" aria-label="ปิด QR Code" data-qr-close class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"><span class="material-symbols-outlined">close</span></button><div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600"><span class="material-symbols-outlined text-3xl">qr_code_scanner</span></div><p class="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6F61]">PROMPTPAY</p><h2 id="payment-qr-title" class="mt-1 text-2xl font-extrabold text-slate-900">สแกนเพื่อชำระเงิน</h2><p class="mt-2 text-sm text-slate-500">เปิดแอปธนาคารแล้วสแกน QR Code นี้</p><div class="mx-auto mt-5 w-fit rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100">${qrSource.outerHTML}</div><div class="mt-5 rounded-2xl bg-slate-50 px-4 py-3"><p class="text-xs font-semibold text-slate-500">ยอดชำระสุทธิ</p><p class="mt-1 text-2xl font-extrabold text-[#00aeb1]">331.00 บาท</p><p class="mt-1 text-xs text-slate-500">บัญชี CordCraft / พร้อมเพย์</p></div><button type="button" data-qr-close class="mt-5 w-full rounded-full bg-[#00CED1] px-4 py-3 font-bold text-white transition hover:bg-[#00b7ba]">ปิดหน้าต่าง</button></section>`;
        document.body.appendChild(qrModal);
        const openQr = () => { qrModal.classList.remove('hidden'); qrModal.classList.add('flex'); document.body.classList.add('overflow-hidden'); };
        const closeQr = () => { qrModal.classList.add('hidden'); qrModal.classList.remove('flex'); document.body.classList.remove('overflow-hidden'); };
        qrModal.addEventListener('click', (event) => { if (event.target.closest('[data-qr-close]')) closeQr(); });
        const qrCard = qrSource.closest('.bg-surface-container');
        qrCard?.addEventListener('click', openQr);
        qrCard?.classList.add('cursor-pointer');
        setTimeout(openQr, 250);
        document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeQr(); });
      }
    }
  });
  if (document.getElementById('kguhoo-auth-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'kguhoo-auth-modal';
  modal.className = 'hidden fixed inset-0 z-[100] items-center justify-center p-4';
  modal.innerHTML = `<div class="absolute inset-0 bg-slate-950/45 backdrop-blur-sm" data-auth-close></div><section role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" class="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5"><button type="button" aria-label="ปิดหน้าต่าง" data-auth-close class="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"><span class="material-symbols-outlined">close</span></button><div class="bg-gradient-to-br from-cyan-50 via-white to-orange-50 px-7 pb-6 pt-8 sm:px-9"><div class="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00CED1] text-white shadow-lg shadow-cyan-200"><span class="material-symbols-outlined text-2xl">person</span></div><p class="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#FF6F61]">KGU HOO MEMBER</p><h2 id="auth-modal-title" class="text-2xl font-extrabold tracking-tight text-slate-900">เข้าสู่ระบบ</h2><p id="auth-modal-subtitle" class="mt-2 text-sm leading-6 text-slate-500">เข้าสู่ระบบเพื่อจัดการคำสั่งซื้อและงานออกแบบของคุณ</p></div><div class="px-7 pb-8 pt-5 sm:px-9"><div class="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1"><button type="button" data-auth-mode="login" class="rounded-lg bg-white px-3 py-2.5 text-sm font-bold text-[#00aeb1] shadow-sm transition">เข้าสู่ระบบ</button><button type="button" data-auth-mode="register" class="rounded-lg px-3 py-2.5 text-sm font-bold text-slate-500 transition">สมัครสมาชิก</button></div><form data-auth-form class="space-y-4"><label class="block"><span class="mb-1.5 block text-sm font-semibold text-slate-700">ชื่อผู้ใช้</span><input required name="name" autocomplete="username" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#00CED1] focus:ring-4 focus:ring-cyan-100" placeholder="กรอกชื่อผู้ใช้ของคุณ"></label><label class="block"><span class="mb-1.5 block text-sm font-semibold text-slate-700">รหัสผ่าน</span><input required name="password" type="password" minlength="4" autocomplete="current-password" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#00CED1] focus:ring-4 focus:ring-cyan-100" placeholder="อย่างน้อย 4 ตัวอักษร"></label><label data-auth-confirm-wrap class="hidden block"><span class="mb-1.5 block text-sm font-semibold text-slate-700">ยืนยันรหัสผ่าน</span><input name="confirmPassword" type="password" minlength="4" autocomplete="new-password" class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#00CED1] focus:ring-4 focus:ring-cyan-100" placeholder="กรอกรหัสผ่านอีกครั้ง"></label><p data-auth-error class="hidden text-sm font-semibold text-red-500"></p><button type="submit" class="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00CED1] px-4 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-cyan-100 transition hover:bg-[#00b7ba] active:scale-[.99]"><span data-auth-submit>เข้าสู่ระบบ</span><span class="material-symbols-outlined text-lg">arrow_forward</span></button></form><p class="mt-5 text-center text-xs text-slate-400">ข้อมูลของคุณจะถูกเก็บไว้ในอุปกรณ์นี้เท่านั้น</p></div></section>`;
  document.body.appendChild(modal);
  let mode = 'login';
  let purchasePromptActive = false;
  const authHeader = modal.querySelector('#auth-modal-title').parentElement;
  const purchaseImage = document.createElement('img');
  purchaseImage.src = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOp8WSTYjJYYuVGdZh0l-rNpXcTdtzCghSOfDuUZVi2ZgdHFFfOgrLeyM2tVrXX4IGRwdrmea3HDO9mP28xekZGmVh77sE1q0-yUq6kmbT8w7uE_wpw9Cqz_jm-54LmWUINGwECp0E_L5tMji51RfrdH5Md1fCW6p_Xh7XTXozAvklyCe7U43vEoK3Y6KhNfFhh3W_q1K2fx0t2D7lzHr8qAYI-UUShldcNRKnOLY';
  purchaseImage.alt = 'หูฟังถักแฮนด์เมดลายดอกเดซี่';
  purchaseImage.className = 'hidden absolute right-7 top-1/2 h-24 w-24 -translate-y-1/2 rounded-2xl object-cover shadow-lg';
  authHeader.classList.add('relative');
  authHeader.appendChild(purchaseImage);
  const form = modal.querySelector('[data-auth-form]');
  const confirmWrap = modal.querySelector('[data-auth-confirm-wrap]');
  const error = modal.querySelector('[data-auth-error]');
  const setPurchaseVisual = (enabled) => {
    purchasePromptActive = enabled;
    purchaseImage.classList.toggle('hidden', !enabled);
    authHeader.style.paddingRight = enabled ? '8rem' : '';
    modal.querySelector('#auth-modal-title').style.maxWidth = enabled ? 'calc(100% - 1rem)' : '';
    modal.querySelector('#auth-modal-subtitle').style.maxWidth = enabled ? 'calc(100% - 1rem)' : '';
  };
  form.querySelectorAll('input[type="password"]').forEach((input) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'relative';
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);
    input.classList.add('pr-12');

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'absolute inset-y-0 right-0 flex w-12 items-center justify-center border-0 bg-transparent shadow-none rounded-r-xl text-slate-400 transition hover:text-slate-700 focus:outline-none';
    toggle.style.setProperty('outline', 'none', 'important');
    toggle.style.setProperty('border', '0', 'important');
    toggle.style.setProperty('box-shadow', 'none', 'important');
    toggle.style.setProperty('-webkit-tap-highlight-color', 'transparent');
    toggle.setAttribute('aria-label', 'แสดงรหัสผ่าน');
    toggle.setAttribute('title', 'แสดงรหัสผ่าน');
    toggle.innerHTML = '<span class="material-symbols-outlined text-xl" aria-hidden="true">visibility</span>';
    toggle.addEventListener('click', () => {
      const showPassword = input.type === 'password';
      input.type = showPassword ? 'text' : 'password';
      toggle.setAttribute('aria-label', showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
      toggle.setAttribute('title', showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
      toggle.firstElementChild.textContent = showPassword ? 'visibility_off' : 'visibility';
      toggle.blur();
      input.blur();
    });
    wrapper.appendChild(toggle);
  });
  const setMode = (next) => {
    mode = next;
    const register = mode === 'register';
    modal.querySelector('#auth-modal-title').textContent = register ? 'สมัครสมาชิก' : purchasePromptActive ? 'เข้าสู่ระบบก่อนสั่งซื้อ' : 'เข้าสู่ระบบ';
    modal.querySelector('#auth-modal-subtitle').textContent = register ? (purchasePromptActive ? 'สร้างบัญชีเพื่อสั่งซื้อและติดตามสถานะคำสั่งซื้อ' : 'สร้างบัญชีเพื่อบันทึกงานออกแบบและติดตามคำสั่งซื้อ') : (purchasePromptActive ? 'กรุณาเข้าสู่ระบบหรือสมัครสมาชิกก่อนดำเนินการสั่งซื้อ' : 'เข้าสู่ระบบเพื่อจัดการคำสั่งซื้อและงานออกแบบของคุณ');
    modal.querySelector('[data-auth-submit]').textContent = register ? 'สร้างบัญชี' : 'เข้าสู่ระบบ';
    confirmWrap.classList.toggle('hidden', !register);
    modal.querySelectorAll('[data-auth-mode]').forEach((button) => {
      const active = button.dataset.authMode === mode;
      button.classList.toggle('bg-white', active); button.classList.toggle('text-[#00aeb1]', active); button.classList.toggle('shadow-sm', active); button.classList.toggle('text-slate-500', !active);
    });
    error.classList.add('hidden');
  };
  const close = () => { modal.querySelector('[data-auth-notice]')?.remove(); setPurchaseVisual(false); form.querySelectorAll('input[name="password"], input[name="confirmPassword"]').forEach((input) => { input.type = 'password'; const icon = input.parentElement?.querySelector('button [aria-hidden="true"]'); const toggle = icon?.closest('button'); if (icon) icon.textContent = 'visibility'; if (toggle) { toggle.setAttribute('aria-label', 'แสดงรหัสผ่าน'); toggle.setAttribute('title', 'แสดงรหัสผ่าน'); } }); modal.classList.add('hidden'); modal.classList.remove('flex'); document.body.classList.remove('overflow-hidden'); form.reset(); };
  const open = (next = 'login', forPurchase = false) => { setPurchaseVisual(forPurchase); setMode(next); modal.classList.remove('hidden'); modal.classList.add('flex'); document.body.classList.add('overflow-hidden'); setTimeout(() => form.querySelector('input')?.focus(), 0); };
  modal.addEventListener('click', (event) => { const modeButton = event.target.closest('[data-auth-mode]'); if (modeButton) setMode(modeButton.dataset.authMode); if (event.target.closest('[data-auth-close]')) close(); });
  const readAccounts = () => {
    try {
      const accounts = JSON.parse(localStorage.getItem('kguhooAccounts') || '[]');
      return Array.isArray(accounts) ? accounts : [];
    } catch {
      return [];
    }
  };
  try {
    const session = JSON.parse(localStorage.getItem('kguhooAuth') || 'null');
    if (session?.name && !readAccounts().some((account) => String(account.name || '').trim().toLocaleLowerCase() === String(session.name).trim().toLocaleLowerCase())) {
      localStorage.removeItem('kguhooAuth');
    }
  } catch {
    localStorage.removeItem('kguhooAuth');
  }
  const hashPassword = async (password) => {
    if (!window.crypto?.subtle) throw new Error('Secure password hashing is unavailable in this browser context.');
    const bytes = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  };
  const showAuthNotice = (message) => {
    modal.querySelector('[data-auth-notice]')?.remove();
    try {
      if (typeof navigator.vibrate === 'function') navigator.vibrate([150, 80, 150]);
    } catch {
      // Vibration is optional and may be blocked by the browser or device.
    }
    const notice = document.createElement('div');
    notice.dataset.authNotice = '';
    notice.className = 'absolute inset-0 z-[120] flex items-center justify-center bg-slate-950/35 p-4';
    notice.innerHTML = `<section role="alertdialog" aria-modal="true" aria-labelledby="auth-notice-title" class="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl"><div class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-rose-500"><span class="material-symbols-outlined text-2xl animate-pulse">error</span></div><h3 id="auth-notice-title" class="text-lg font-extrabold text-slate-900">ตรวจสอบข้อมูลอีกครั้ง</h3><p data-auth-notice-message class="mt-2 text-sm leading-6 text-slate-600"></p><div class="mt-5 grid grid-cols-2 gap-2"><button type="button" data-notice-close class="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50">ลองอีกครั้ง</button><button type="button" data-notice-register class="rounded-xl bg-[#00CED1] px-3 py-2.5 text-sm font-bold text-white hover:bg-[#00b7ba]">สมัครสมาชิก</button></div></section>`;
    notice.querySelector('[data-auth-notice-message]').textContent = message;
    notice.addEventListener('click', (event) => {
      if (event.target === notice || event.target.closest('[data-notice-close]')) notice.remove();
      if (event.target.closest('[data-notice-register]')) { notice.remove(); setMode('register'); }
    });
    modal.appendChild(notice);
    notice.querySelector('[data-notice-close]').focus();
  };
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const normalizedName = name.toLocaleLowerCase();
    const password = String(data.get('password') || '');
    const accounts = readAccounts();
    const accountIndex = accounts.findIndex((account) => String(account.name || '').trim().toLocaleLowerCase() === normalizedName);
    error.classList.remove('hidden');

    if (mode === 'register') {
      if (password !== data.get('confirmPassword')) {
        error.textContent = 'รหัสผ่านไม่ตรงกัน กรุณาตรวจสอบอีกครั้ง';
        return;
      }
      if (accountIndex !== -1) {
        error.textContent = 'ชื่อผู้ใช้นี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบ';
        return;
      }
      try {
        accounts.push({ name, passwordHash: await hashPassword(password), createdAt: new Date().toISOString() });
        localStorage.setItem('kguhooAccounts', JSON.stringify(accounts));
      } catch {
        error.textContent = 'ไม่สามารถสร้างบัญชีได้ กรุณาลองใหม่อีกครั้ง';
        return;
      }
    } else {
      if (accountIndex === -1) {
        showAuthNotice('ข้อมูลเข้าสู่ระบบไม่ถูกต้อง กรุณาตรวจสอบชื่อผู้ใช้และรหัสผ่านอีกครั้ง หากยังไม่มีบัญชี กรุณาสมัครสมาชิกก่อน');
        return;
      }
      try {
        if (accounts[accountIndex].passwordHash !== await hashPassword(password)) {
          showAuthNotice('ข้อมูลเข้าสู่ระบบไม่ถูกต้อง กรุณาตรวจสอบชื่อผู้ใช้และรหัสผ่านอีกครั้ง');
          return;
        }
      } catch {
        error.textContent = 'ไม่สามารถตรวจสอบบัญชีได้ กรุณาลองใหม่อีกครั้ง';
        return;
      }
    }

    localStorage.setItem('kguhooAuth', JSON.stringify({ name: accounts[accountIndex]?.name || name, mode, loggedInAt: new Date().toISOString() }));
    close();
    location.reload();
  });
  document.addEventListener('click', (event) => {
    const purchaseTrigger = event.target.closest('[data-auth-required="purchase"]');
    if (!purchaseTrigger) return;
    let hasValidSession = false;
    try {
      const session = JSON.parse(localStorage.getItem('kguhooAuth') || 'null');
      hasValidSession = Boolean(session?.name && readAccounts().some((account) => String(account.name || '').trim().toLocaleLowerCase() === String(session.name).trim().toLocaleLowerCase()));
    } catch {
      hasValidSession = false;
    }
    if (hasValidSession) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    open('login', true);
  }, true);
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.classList.contains('hidden')) close(); });
  document.addEventListener('click', (event) => { const trigger = event.target.closest('.login-button, .register-button'); if (!trigger) return; event.preventDefault(); event.stopImmediatePropagation(); open(trigger.classList.contains('register-button') ? 'register' : 'login'); }, true);
})();
