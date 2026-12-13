Williams Family Cleaners — website package
============================================

WHAT'S IN HERE
--------------
  index.html        Home page
  services.html     Services & prices
  about.html        About us
  contact.html      Quote form + postcode checker
  assets/style.css  Shared design system (light + dark mode)
  assets/script.js  Menu, tabs, FAQ, form prefill, postcode check, reveals
  assets/img/       Photography (hero + 6 service photos + cleaning caddy)
  assets/fonts/     Self-hosted brand fonts (General Sans + Caprasimo, woff2)
  robots.txt        Search engine rules
  sitemap.xml       Page list for Google

HOW TO UPDATE YOUR GITHUB PAGES SITE
------------------------------------
1. Upload everything in this folder to your repository root
   (the same place as your current index.html and logo.png).
2. Your official logo is included: logo.png (header + footer) and
   favicon.png (browser tab icon). Nothing else from your old site
   needs to stay. To use a different logo file later, just replace
   those two files at the repository root.

ONE THING TO PERSONALISE: SOCIAL LINKS
--------------------------------------
The footer "Follow us" buttons for Facebook and Instagram currently use
placeholder addresses. In each of the 4 HTML files, find and replace:

  YOUR-PAGE-NAME   ->  your Facebook page name
                       (e.g. facebook.com/YOUR-PAGE-NAME becomes
                        facebook.com/williamsfamilycleaners)

  YOUR-HANDLE      ->  your Instagram username

The Google button already works (it opens a Google Maps search for the
business). If you have a Google Business profile or review link you'd
rather use, swap the URL in the same spot — search for
"Find Williams Family Cleaners on Google" in the files.

No build step is needed: it is plain HTML/CSS/JS, exactly like before.
