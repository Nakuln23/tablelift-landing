// === Site config (edit these) ===
const SITE = {
  // Change this string to rebrand the UI, title, and metadata.
  name: "TableLift",
  // Published Tally form ID. Also update the embed and fallback URLs in index.html.
  tallyFormId: "X50Vbj",
  // Dodo Payments checkout URL for the $19 founder pre-sale.
  founderCheckoutUrl: "",
};

function httpUrl(value) {
  try {
    const url = new URL(value.trim());
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-app-name]").forEach((element) => {
    element.textContent = SITE.name;
  });
  document.title = `${SITE.name} — Private PDF statement conversion`;
  document.querySelector('meta[name="description"]').content =
    `${SITE.name} converts bank and credit-card statement PDFs into Excel, CSV, QuickBooks, Xero, and YNAB formats on your computer.`;

  const waitlist = document.querySelector("#waitlist");
  const embed = document.querySelector("#waitlist-embed");
  const embedUrl = new URL(embed.dataset.tallySrc);
  embedUrl.pathname = `/embed/${SITE.tallyFormId}`;
  embed.dataset.tallySrc = embedUrl.href;
  embed.title = `${SITE.name} waitlist`;
  const founderNote = document.querySelector("#founder-note");
  const checkout = httpUrl(SITE.founderCheckoutUrl);

  function loadWaitlistEmbed() {
    window.Tally?.loadEmbeds?.();
    if (!embed.hasAttribute("src")) {
      embed.src = embed.dataset.tallySrc;
    }
  }

  const widget = document.createElement("script");
  widget.src = "https://tally.so/widgets/embed.js";
  widget.addEventListener("load", loadWaitlistEmbed);
  widget.addEventListener("error", loadWaitlistEmbed);
  document.head.append(widget);

  function showWaitlist(target) {
    waitlist.scrollIntoView({ block: "start" });
    target.focus({ preventScroll: true });
    if (target.getBoundingClientRect().bottom > window.innerHeight) {
      target.scrollIntoView({ block: "center" });
    }
  }

  document.querySelectorAll("[data-founder]").forEach((link) => {
    if (checkout) {
      link.href = checkout;
      return;
    }
    link.addEventListener("click", (event) => {
      event.preventDefault();
      founderNote.hidden = false;
      showWaitlist(founderNote);
    });
  });

  const heroEmail = document.querySelector("#hero-email");
  const heroEmailError = document.querySelector("#hero-email-error");

  heroEmail.addEventListener("input", () => {
    heroEmailError.textContent = "";
    heroEmail.removeAttribute("aria-invalid");
  });

  document.querySelector("#hero-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = heroEmail.value.trim();
    if (!email || !heroEmail.validity.valid) {
      heroEmail.setAttribute("aria-invalid", "true");
      heroEmailError.textContent = email ? "Enter a valid email address." : "Enter your email address.";
      heroEmail.focus();
      return;
    }

    embed.removeAttribute("src");
    embed.dataset.tallySrc = `${embedUrl.href}&email=${encodeURIComponent(email)}`;
    loadWaitlistEmbed();
    waitlist.scrollIntoView({ block: "start" });
  });
});
