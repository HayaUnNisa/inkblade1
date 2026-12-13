# Inkblade (inkblade.xyz)

A fun-facts and trivia website built with Astro. It has 15 articles, 10 quizzes, 6 category pages and every page AdSense expects to see.

## Run it on your computer
```
npm install
npm run dev      # opens at http://localhost:4321
npm run build    # creates the final site in /dist
```

## Put it online with GitHub and Vercel
1. Make a new GitHub repository called `inkblade` and upload everything in this folder.
2. In Vercel, click **Add New → Project**, pick the repo, and keep the defaults. Vercel detects Astro on its own. Click **Deploy**.
3. In the Vercel project, open **Settings → Domains** and add `inkblade.xyz` and `www.inkblade.xyz`.
4. At your domain registrar, add the DNS records Vercel shows you:
   - an **A** record for `@` pointing to `76.76.21.21`
   - a **CNAME** record for `www` pointing to `cname.vercel-dns.com`
   (If Vercel shows different values, use the ones Vercel gives you.)

## Set up the contact email
The site lists **contact@inkblade.xyz**. Create that address before you apply to AdSense. ImprovMX is a free option that forwards it to your Gmail.

## Apply to AdSense
1. Wait until the site is live on inkblade.xyz and every page loads.
2. Submit `https://inkblade.xyz/sitemap-index.xml` in Google Search Console.
3. Sign up at adsense.google.com and add the site.
4. AdSense gives you a `<script>` tag. Paste it into `src/layouts/Base.astro` where the comment says **GOOGLE ADSENSE**, then push the change to GitHub.
5. Put your publisher line in `public/ads.txt`, replacing the comment.
6. Once you're approved, go to **Privacy & messaging** in AdSense and turn on Google's consent message for European and UK visitors.

## Add new content
- **Article:** add a `.md` file to `src/data/articles/`. Copy the frontmatter from an existing article. The file name becomes the page URL.
- **Quiz:** add a `.json` file to `src/data/quizzes/` in the same format as the others. Answer order is shuffled automatically.
- Category slugs you can use: `movies-tv`, `history`, `science`, `geography`, `animals`, `food-culture`.
