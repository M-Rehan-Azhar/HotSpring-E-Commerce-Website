const routes = {
  'index.html': '/', 'category.html': '/category', 'about.html': '/about', 'contact.html': '/contact',
  'login_page.html': '/login', 'register_page.html': '/register', 'forget_password.html': '/forgot-password',
  'my-account.html': '/my-account', 'EditAccount.html': '/edit-account', 'edit_account.html': '/edit-account',
  'edit-billing-address.html': '/edit-billing-address', 'edit-shipping-address.html': '/edit-shipping-address',
  'ShoppingCart.html': '/shopping-cart', 'shopping_cart.html': '/shopping-cart', 'PaymentForm.html': '/payment',
  'OrderSummary.html': '/order-summary', 'OrderDetails.html': '/order-details', 'TermsConditions.html': '/terms-conditions',
  'product_detail.html': '/product-detail'
};

function go(target) {
  window.location.href = routes[target] || target;
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function makeSvg(c1, c2, w, h, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)" rx="4"/><ellipse cx="${w/2}" cy="${h*.62}" rx="${w*.3}" ry="${h*.2}" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/><ellipse cx="${w/2}" cy="${h*.58}" rx="${w*.22}" ry="${h*.14}" fill="rgba(100,180,255,0.25)"/><circle cx="${w*.35}" cy="${h*.56}" r="${w*.035}" fill="rgba(255,255,255,0.55)"/><circle cx="${w/2}" cy="${h*.46}" r="${w*.035}" fill="rgba(255,255,255,0.55)"/><circle cx="${w*.65}" cy="${h*.56}" r="${w*.035}" fill="rgba(255,255,255,0.55)"/><text x="${w/2}" y="${h*.9}" font-family="Arial" font-size="${w*.07}" fill="rgba(255,255,255,0.7)" text-anchor="middle">${label}</text></svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}

function showError(id, show) {
  const el = document.getElementById(id);
  if (el) el.classList[show ? 'add' : 'remove']('show');
  if (el) el.style.display = show ? 'block' : '';
}

function markField(id, error) {
  const el = document.getElementById(id);
  if (el) el.classList[error ? 'add' : 'remove']('error');
  if (el) el.classList[error ? 'add' : 'remove']('input-error');
}

function setupProductDetail() {
  const mainImg = document.getElementById('mainImg');
  const thumbRow = document.getElementById('thumbRow');
  if (!mainImg || !thumbRow || thumbRow.dataset.ready) return;
  thumbRow.dataset.ready = 'true';
  const imgs = [
    makeSvg('#1a4a6e','#0d2d4a',300,240,'Emerald Bay XL'),
    makeSvg('#2a5a7e','#1a3d5a',300,240,'Side View'),
    makeSvg('#1e5c3a','#0d3320',300,240,'Interior View'),
    makeSvg('#4a3a1a','#2d200d',300,240,'Detail View')
  ];
  mainImg.src = imgs[0];
  imgs.forEach((src, index) => {
    const item = document.createElement('div');
    item.className = `thumb-item ${index === 0 ? 'active' : ''}`;
    item.innerHTML = `<img src="${src}" alt="Product thumbnail ${index + 1}"/>`;
    item.addEventListener('click', () => {
      mainImg.src = src;
      thumbRow.querySelectorAll('.thumb-item').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
    });
    thumbRow.appendChild(item);
  });
}

function updateTotal() {
  let base = 650;
  document.querySelectorAll('select').forEach(select => {
    const match = String(select.value).match(/\+\$(\d+)/);
    if (match) base += Number(match[1]);
  });
  const qty = Number(document.getElementById('qtyInput')?.value || 1);
  const total = document.getElementById('totalPrice');
  if (total) total.textContent = '$' + (base * qty).toLocaleString() + '.00';
}

function setupCart() {
  document.querySelectorAll('.cart-item select').forEach(sel => {
    if (sel.dataset.ready) return;
    sel.dataset.ready = 'true';
    sel.addEventListener('change', () => alert('Cart quantity updated.'));
  });
}

function setupForms() {
  const login = document.getElementById('loginForm');
  if (login && !login.dataset.ready) {
    login.dataset.ready = 'true';
    login.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('emailInput')?.value.trim() || '';
      const password = document.getElementById('passwordInput')?.value.trim() || '';
      markField('emailInput', !validEmail(email)); showError('emailError', !validEmail(email));
      markField('passwordInput', !password); showError('passwordError', !password);
      if (validEmail(email) && password) go('my-account.html');
    });
  }
  const register = document.getElementById('registerForm');
  if (register && !register.dataset.ready) {
    register.dataset.ready = 'true';
    register.addEventListener('submit', e => {
      e.preventDefault();
      const checks = [
        ['regEmail', v => validEmail(v), 'regEmailErr'], ['regPassword', v => v.length >= 6, 'regPasswordErr'],
        ['regPassword2', v => v && v === (document.getElementById('regPassword')?.value || ''), 'regPassword2Err'],
        ['regFirstName', v => !!v, 'regFirstNameErr'], ['regLastName', v => !!v, 'regLastNameErr']
      ];
      let ok = true;
      checks.forEach(([id, fn, err]) => { const good = fn(document.getElementById(id)?.value.trim() || ''); markField(id, !good); showError(err, !good); ok = ok && good; });
      if (ok) { alert('Registration successful. Please login.'); go('login_page.html'); }
    });
  }
  const forgot = document.getElementById('forgotForm');
  if (forgot && !forgot.dataset.ready) {
    forgot.dataset.ready = 'true';
    forgot.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('forgotEmail')?.value.trim() || '';
      markField('forgotEmail', !validEmail(email)); showError('forgotEmailErr', !validEmail(email));
      if (validEmail(email)) { alert('Password reset instructions sent.'); go('login_page.html'); }
    });
  }
}

function setupHomeSlider() {
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.dot')];
  if (!slides.length) return;
  window.currentSlide = Math.max(0, slides.findIndex(s => s.classList.contains('active')));
  window.goSlide = n => {
    window.currentSlide = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === window.currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === window.currentSlide));
  };
  window.changeSlide = dir => window.goSlide(window.currentSlide + dir);
}

function placeOrder() {
  let valid = true;
  const required = ['bill_first', 'bill_last', 'bill_phone', 'bill_zip', 'card_type'];
  required.forEach(id => { const bad = !(document.getElementById(id)?.value.trim()); showError('err_' + id, bad); markField(id, bad); valid = valid && !bad; });
  const emailOk = validEmail(document.getElementById('bill_email')?.value.trim() || '');
  showError('err_bill_email', !emailOk); markField('bill_email', !emailOk); valid = valid && emailOk;
  const cardOk = /^\d{16}$/.test((document.getElementById('card_num')?.value || '').replace(/\s/g, ''));
  showError('err_card_num', !cardOk); markField('card_num', !cardOk); valid = valid && cardOk;
  const cvvOk = /^\d{3,4}$/.test(document.getElementById('cvv')?.value.trim() || '');
  showError('err_cvv', !cvvOk); markField('cvv', !cvvOk); valid = valid && cvvOk;
  const tcOk = !!document.getElementById('tcCheck')?.checked;
  showError('err_tc', !tcOk); valid = valid && tcOk;
  if (valid) go('OrderSummary.html');
}

export function initializeAssignmentInteractions() {
  setupHomeSlider(); setupProductDetail(); setupCart(); setupForms(); updateTotal();

  window.doSearch = () => {
    const q = document.getElementById('searchInput')?.value.trim() || document.querySelector('.search-box input, .search-area input')?.value.trim() || '';
    alert(q ? 'Searching for: ' + q : 'Please enter a search term.');
  };
  window.subscribeNewsletter = () => {
    const input = document.getElementById('newsletterEmail') || document.querySelector('input[type="email"]');
    const email = input?.value.trim() || '';
    if (!validEmail(email)) alert('Please enter a valid email.'); else { alert('Thank you for subscribing!'); input.value = ''; }
  };
  window.goCreateAccount = () => go('register_page.html');
  window.toggleShipping = () => document.getElementById('shippingSection')?.classList.toggle('active');
  window.placeOrder = placeOrder;
  window.updateDetails = () => alert('Profile details updated successfully.');
  window.openTab = (event, id) => {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(id)?.classList.add('active');
    event?.currentTarget?.classList.add('active');
  };
  window.addToCartDetail = () => { alert('Emerald Bay XL Hot Tub added to cart.'); go('ShoppingCart.html'); };
  window.addToCartCalc = () => { alert('Item added to cart.'); go('ShoppingCart.html'); };
  window.removeItem = link => { link.closest('.cart-item, tr')?.remove(); alert('Item removed from cart.'); };

  const card = document.getElementById('card_num');
  if (card && !card.dataset.ready) {
    card.dataset.ready = 'true';
    card.addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0,16).replace(/(.{4})/g, '$1 ').trim(); });
  }
  document.querySelectorAll('#qtyInput, select').forEach(el => {
    if (!el.dataset.totalReady) { el.dataset.totalReady = 'true'; el.addEventListener('change', updateTotal); el.addEventListener('input', updateTotal); }
  });
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    if (!btn.dataset.ready) { btn.dataset.ready = 'true'; btn.addEventListener('click', () => go('product_detail.html')); }
  });
  document.querySelectorAll('form[data-search-form], form[data-newsletter-form], form[data-contact-form], form[data-address-form]').forEach(form => {
    if (form.dataset.ready) return;
    form.dataset.ready = 'true';
    form.addEventListener('submit', e => { e.preventDefault(); alert('Submitted successfully.'); });
  });

  return () => {};
}
