# Your book website on GitHub (free)

It is a set of plain pages: no server, no database, nothing to install.

## Pages
- index.html: all your books (cover, genre, date published)
- book.html: one book's own page (overview, Download PDF, Write a review)
- about.html, contact.html, support.html (your UPI QR)

## Try it on your computer first
Double-click index.html. Everything works offline, except that Gmail opens online.

## Put your own details in
1. Email address: assets/site.js, near the top (EMAIL). It is already set to your Contact email. Change it if you prefer another one. Note: the address is visible to anyone who views the page source, so expect some spam.
2. UPI QR: save your QR image as upi-qr.png in the main folder (next to index.html).
3. Amazon link: in books.js, paste the link into amazon: '' to show a "Buy on Amazon" button.
4. Publish date: books.js, published: '2026-12-29'.
5. Reviews you want to show on the book page: books.js, inside reviews: [ ... ].

## Publish with GitHub Pages
1. On github.com click New repository. Name it, for example, books. Choose Public. (As far as I know, free Pages needs a public repo. Others can read or copy the files but cannot change yours.)
2. Click "uploading an existing file", drag in everything inside this folder (not the folder itself), then Commit changes.
3. In the repo: Settings, Pages, Source: "Deploy from a branch", Branch: main, folder: / (root), Save.
4. After a minute your site is at https://YOUR-USERNAME.github.io/books/
5. Optional custom address, such as books.sivashankari.com: in Settings, Pages, enter it under Custom domain. At your domain provider add a CNAME record: books pointing to YOUR-USERNAME.github.io. Tick "Enforce HTTPS" once it appears.

## Make the emails easy to find in Gmail
Every email from the site starts with a tag in the subject:
- [BookSite Review] Book title – 4/5
- [BookSite Suggestion] Book title
- [BookSite Subscribe] New book alerts
- [BookSite Message] Book title

One-time Gmail filter: in Gmail's search box type  subject:BookSite  then click the small options icon at the right, choose Create filter, tick "Apply the label" and make a new label called Book site. You can also tick "Never send it to Spam". To see only reviews, search  subject:"BookSite Review".
Your new-book list is simply everyone with a [BookSite Subscribe] email. When a book is out, write one email and put their addresses in BCC.

## Adding Book 2 later
1. Make a folder books/new-slug with cover.jpg and book.pdf.
2. In books.js copy the book block, change the details, and set number: 2.
The home page, book page and review form pick it up automatically.

## Notes
- Reviews are not posted on the site by readers. They arrive by email, and you choose what to show.
- When the site is live, tell Claude the address so the last page of the PDF can get the link.
