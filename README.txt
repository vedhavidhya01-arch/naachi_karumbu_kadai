Naachi Karumbu Kadai - Starter Website

Files:
- index.html : website content
- style.css  : traditional green, cream and brown styling
- script.js  : quantity controls, mobile menu and WhatsApp order form

How to run:
1. Extract the ZIP file.
2. Open the NaachiKarumbuKadai folder in VS Code.
3. Open index.html in a browser (or use the Live Server extension).

Important:
Before accepting real orders, open script.js and replace:
const shopWhatsAppNumber = "918903578907";
The shop phone/WhatsApp number is set to 8903578907 (India country code 91).

This is a frontend starter website. It does not yet save orders to a database or include a Django admin dashboard.

Instagram section:
- The homepage includes a Visit Instagram link set to https://www.instagram.com/naachi_shopping/
- If the shop's actual Instagram username is different, update that URL in index.html (there are two links).
- The hero banner uses a farm landscape image from Unsplash; internet access is required to load it.


Updates in this version:
- Added the supplied Naachi Groups logo to the header and footer.
- Added a traditional sugarcane Pongal image in the Fresh Pick section.
- Set the order form WhatsApp destination to 918903578907.
- Added a tap-to-call phone link for 8903578907.

Admin dashboard note:
This project is still a static HTML/CSS/JavaScript website. A secure admin login,
order database, and order-management dashboard need a backend (for example Django
with SQLite/MySQL). The current WhatsApp form opens a pre-filled WhatsApp message;
it does not store orders on the website.
