# TableLift landing page

A static waitlist page for a planned Mac and Windows desktop app that converts bank and credit-card statement PDFs locally. Tauri is the planned app stack. This repo contains the landing page.

## Preview and publish

Open `index.html` in a browser or serve this folder with any static server. There is no build step. For GitHub Pages, publish from the root of the `main` branch. Relative asset paths support the project URL at `https://nakuln23.github.io/tablelift-landing/`.

## Setup for Nakul

1. The waitlist uses Tally’s official standard embed for the published form `X50Vbj`. Completed signups are stored in Tally and will also go to Google Sheets if you connect that integration in Tally. To switch forms, update `SITE.tallyFormId` in `app.js` and the form ID in both the iframe’s `data-tally-src` and the direct Tally fallback link in `index.html`. [Published waitlist form](https://tally.so/r/X50Vbj) · [Tally embed guide](https://tally.so/help/embed-your-form)
2. `SITE.founderCheckoutUrl` is still a placeholder for the Dodo Payments checkout URL for the $19 founder pre-sale. Until a valid HTTP(S) URL is set, the founder links go to the waitlist and show a note that the pre-sale opens soon.
3. Optionally add a contact email in the footer.
4. Change `SITE.name` in `app.js` to rename the live UI, iframe title, page title, and meta description. Elements marked `data-app-name` use the configured name. Also update the fallback text in `index.html` for readers with JavaScript disabled and for crawlers. Candidates are TableLift, SheetLift, DocShift, Unpdf, and Paperwise. Domain availability and trademarks are unverified.

### Enable hero email prefill in Tally

The hero passes the email in the embed URL. The published form has no hidden fields and its visible Email question has no default answer, so the Email input stays blank today. In the Tally editor:

1. Insert a Hidden field block named exactly `email` (case-sensitive).
2. On the Email question, turn on **Default answer** and select the `email` hidden field.
3. Republish the form.

[Tally pre-populate guide](https://tally.so/help/pre-populate-form-fields) · [Tally hidden fields guide](https://tally.so/help/hidden-fields)

### Published form changes to make in Tally

- Add **Platform** as a distinct required question with the options **Mac**, **Windows**, and **Both**. The published form currently has no Platform question.
- Make **Banks you use** optional. The published form currently requires it.
- Optionally connect Google Sheets in Tally. The integration is currently disconnected.

## 30-day validation

Go forward if 30+ people buy the $19 pre-sale, or if the waitlist reaches 300+ signups with at least 25% bookkeepers and 40% wanting Windows. Platform share cannot be measured until the published Tally form includes the distinct Platform question. Count “Both” as Windows interest.
