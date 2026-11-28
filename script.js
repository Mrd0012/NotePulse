document.addEventListener('DOMContentLoaded', () => {
  initWaitlistForm();
  initPricingToggle();
  initFaqAccordion();
  updateFooterYear();
});

/**
 * 1. Hero Email Waitlist Signup & Validation
 */
function initWaitlistForm() {
  const form = document.getElementById('waitlist-form');
  const emailInput = document.getElementById('waitlist-email');
  const inputGroup = form?.querySelector('.input-group');
  const feedback = document.getElementById('form-feedback');

  if (!form || !emailInput || !feedback) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFeedback = (message, type) => {
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
    inputGroup?.classList.toggle('has-error', type === 'error');
  };

  emailInput.addEventListener('input', () => {
    if (inputGroup?.classList.contains('has-error')) {
      setFeedback('', '');
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!email) {
      setFeedback('Please enter your email address.', 'error');
      emailInput.focus();
      return;
    }

    if (!emailRegex.test(email)) {
      setFeedback('Please enter a valid work email (e.g., alex@company.com).', 'error');
      emailInput.focus();
      return;
    }

    // Simulate successful waitlist registration
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Joining...';

    setTimeout(() => {
      setFeedback(`You're on the list! We sent an invite confirmation to ${email}.`, 'success');
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 450);
  });
}

/**
 * 2. Interactive Pricing Toggle (Monthly vs. Yearly with 20% Discount)
 */
function initPricingToggle() {
  const toggleBtn = document.getElementById('billing-switch');
  const monthlyLabel = document.getElementById('label-monthly');
  const yearlyLabel = document.getElementById('label-yearly');
  const priceAmounts = document.querySelectorAll('.plan-price .amount');
  const billingNotes = document.querySelectorAll('.billing-note[data-monthly-text]');

  if (!toggleBtn) return;

  let isYearly = false;

  const updatePricingUI = () => {
    toggleBtn.setAttribute('aria-checked', String(isYearly));
    monthlyLabel?.classList.toggle('active', !isYearly);
    yearlyLabel?.classList.toggle('active', isYearly);

    priceAmounts.forEach((amountEl) => {
      const targetPrice = isYearly ? amountEl.dataset.yearly : amountEl.dataset.monthly;
      amountEl.textContent = targetPrice;
    });

    billingNotes.forEach((noteEl) => {
      noteEl.textContent = isYearly ? noteEl.dataset.yearlyText : noteEl.dataset.monthlyText;
    });
  };

  toggleBtn.addEventListener('click', () => {
    isYearly = !isYearly;
    updatePricingUI();
  });
}

/**
 * 3. Single-Open FAQ Accordion
 */
function initFaqAccordion() {
  const accordion = document.getElementById('faq-accordion');
  if (!accordion) return;

  const items = accordion.querySelectorAll('.accordion-item');

  items.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');

    trigger?.addEventListener('click', () => {
      const isCurrentlyOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Close all items first
      items.forEach((otherItem) => {
        const otherTrigger = otherItem.querySelector('.accordion-trigger');
        const otherPanel = otherItem.querySelector('.accordion-panel');
        otherTrigger?.setAttribute('aria-expanded', 'false');
        otherItem.classList.remove('is-open');
        if (otherPanel) otherPanel.hidden = true;
      });

      // Open clicked item if it wasn't already open
      if (!isCurrentlyOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        item.classList.add('is-open');
        if (panel) panel.hidden = false;
      }
    });
  });
}

/**
 * 4. Keep Footer Copyright Year Current
 */
function updateFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
