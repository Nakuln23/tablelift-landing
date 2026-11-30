# TableLift landing page

A static waitlist page for a planned Mac and Windows desktop app that converts bank and credit-card statement PDFs locally. Tauri is the planned app stack. This repo contains the landing page.

## Preview and publish

Open `index.html` in a browser or serve this folder with any static server. There is no build step. For GitHub Pages, publish from the root of the `main` branch. Relative asset paths support the project URL at `https://nakuln23.github.io/tablelift-landing/`.

## Setup for Nakul

1. Set `SITE.formEndpoint` in `app.js` to a Formspree or Tally submission URL that accepts a cross-origin form POST. Until set, the form shows a thank-you message and submissions are not stored. Use a submission endpoint that accepts the five named fields and returns an HTTP success status after saving them. A public form page URL may require a submission integration.
2. Set `SITE.founderCheckoutUrl` to the Dodo Payments checkout URL for the $19 founder pre-sale. Until set, the founder links go to the waitlist and show a note that the pre-sale opens soon.
3. Optionally add a contact email in the footer. The page currently omits it.
4. Choose the final name and change `SITE.name` in `app.js` to update the live UI, title, and meta description. Elements marked `data-app-name` use the configured name. The HTML contains fallback text for no-JavaScript readers and crawlers, which can also be refreshed before publishing. Candidates are TableLift, SheetLift, DocShift, Unpdf, and Paperwise. None has been checked for domain availability or trademarks.

The waitlist and checkout backends are placeholders until those constants are set.

## 30-day validation

Go forward if 30+ people buy the $19 pre-sale, or if the waitlist reaches 300+ signups with at least 25% bookkeepers and 40% wanting Windows. Role and platform are distinct fields so those shares can be measured. Count “Both” as Windows interest.
