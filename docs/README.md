# Building markka.net

I wanted a place to share the decisions behind my projects, including work where I can’t share the code. [MediStudy](../medistudy/) is one example. Its screenshots show the real interface with simulated data.

## How it works

The site uses HTML, CSS and JavaScript on GitHub Pages. I keep the English content in the HTML so the projects and contact form remain available without JavaScript.

- The language switch covers English and Finnish. The browser remembers language and theme preferences.
- Each section has its own link. You can navigate the tabs with the arrow keys, Home and End.
- Technology filters search the full list, including projects in the collapsed section.
- Formspree handles the contact form.

## Using Codex

I used Codex to explore designs, write code and test the site. The mobile tests caught a problem with the first version of the project filters. When the only match was far down the page, the first screen showed a list of faded cards. The filter now shows just the matching projects.
