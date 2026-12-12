# Design Philosophy

Back in college, I spent a lot of time in web development and was drawn to pixel-perfect frontends. I loved when every element had a bit of life — borders that reacted, icons that moved, pages that felt dynamic. Most of my earlier portfolio versions were filled with that energy. They reflected the kind of work I was focused on back then, and the kind of portfolios I looked up to.

After moving into data and finishing college, that changed. My approach to design became calmer, more deliberate. I started to prefer things that were clean, typographic, and minimal — where the impact comes from clarity rather than decoration.

This version takes that one step further. The site is now laid out like a book: a title page, and a handful of chapters — about, work, books, blog — each opening with a big title and a single line under it. *What I have read, and what I mean to. What I have figured out, and what I am still working out.* A literature kid who took a wrong turn into data was always going to end up here.

The type does most of the work. Sofia Sans for reading, Google Sans Code wherever the machine is talking, and Alegreya for the books, because books deserve a serif. Two colours and nothing else: violet on white by day, yellow on near-black by night.

Motion is still there, but it whispers. Nothing moves until you ask it to. Hover over a link and it gains a small mark — `<github>`, an `@` before mail, the full stop in *asad.* turning into a `!`. The breadcrumb inks itself in. A book flips to show its year and genre. On the about page, *pretending to be* quietly becomes *becoming*. They are hints, not decoration — if you never notice them, the page still works.

There are also a few corners that are just for fun. A 404 page that guesses what you meant. A chess page that reads my games live from Lichess and is honest about how badly I play. A colophon that lists the site's past editions like a book's printing history, and measures what the page cost you to load. And a few things hidden that I won't mention here.

The goal is still the same: something that feels quiet but intentional. Minimal, but not empty. Personal, but not loud.

## How it is made

The earlier versions of this site I designed and built by hand, one pixel at a time. This one I made with Claude — I bring the taste, the words and the stubbornness about small details, and Claude does the heavy lifting, from research to code to checking every hover in the browser. Thank you, Claude.

It is React and Vite, with the posts written in Markdown, and GitHub Actions deploys it to GitHub Pages on every push to main.
