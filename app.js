// === Site config (edit these) ===
const SITE = {
  // Change this string to rebrand the UI, title, and metadata.
  name: "TableLift",
  // Formspree or Tally form submission endpoint, e.g. "https://formspree.io/f/xxxxxxxx".
  formEndpoint: "",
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
  const form = document.querySelector("#waitlist-form");
  const email = document.querySelector("#email");
  const role = document.querySelector("#role");
  const thanks = document.querySelector("#thanks");
  const founderNote = document.querySelector("#founder-note");
  const submitError = document.querySelector("#submit-error");
  const submitButton = form.querySelector('button[type="submit"]');
  const endpoint = httpUrl(SITE.formEndpoint);
  const checkout = httpUrl(SITE.founderCheckoutUrl);
  const fields = [
    [email, "Enter a valid email address."],
    [role, "Select your role."],
    [document.querySelector("#platform"), "Select the platform you’re interested in."],
    [document.querySelector("#banks"), "Enter the names of the banks you use."],
    [document.querySelector("#statements"), "Select how many statements you handle per month."],
  ];

  function showWaitlist(target) {
    waitlist.scrollIntoView({ block: "start" });
    target.focus({ preventScroll: true });
    if (target.getBoundingClientRect().bottom > window.innerHeight) {
      target.scrollIntoView({ block: "center" });
    }
  }

  function validate(field, message) {
    const valid = field.validity.valid && Boolean(field.value.trim());
    const error = document.getElementById(field.getAttribute("aria-describedby"));
    error.textContent = valid ? "" : message;
    if (valid) {
      field.removeAttribute("aria-invalid");
    } else {
      field.setAttribute("aria-invalid", "true");
    }
    return valid;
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
  document.querySelector("#hero-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.hidden && !submitButton.disabled) {
      email.value = heroEmail.value.trim() || email.value;
      if (email.hasAttribute("aria-invalid")) {
        validate(email, fields[0][1]);
      }
      const nextField = fields.find(([field]) => !field.validity.valid || !field.value.trim());
      showWaitlist(nextField?.[0] ?? submitButton);
    } else {
      if (form.hidden) {
        showWaitlist(thanks);
      } else {
        waitlist.scrollIntoView({ block: "start" });
      }
    }
  });

  fields.forEach(([field, message]) => {
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) {
        validate(field, message);
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitButton.disabled) {
      return;
    }
    submitError.textContent = "";
    const invalid = fields.filter(([field, message]) => !validate(field, message));
    if (invalid.length) {
      invalid[0][0].focus();
      return;
    }

    const data = new FormData(form);
    data.set("banks", data.get("banks").trim());
    submitButton.disabled = true;
    form.setAttribute("aria-busy", "true");
    try {
      // Submissions are not stored yet until the endpoint is set.
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!response.ok) {
          throw new Error("Waitlist submission failed");
        }
      }
      document.querySelector("#thanks-message").textContent = endpoint
        ? "You’re on the waitlist. Look out for email updates about the founder pre-sale and launch."
        : "Waitlist registration opens soon. Your details weren’t sent or saved.";
      form.hidden = true;
      thanks.hidden = false;
      showWaitlist(thanks);
    } catch {
      submitError.textContent = "We couldn’t submit your signup. Your answers are still here. Please try again.";
    } finally {
      form.removeAttribute("aria-busy");
      submitButton.disabled = false;
    }
  });

  submitButton.disabled = false;
});
