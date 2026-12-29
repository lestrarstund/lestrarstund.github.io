# Lestrarstund

Gagnvirkt lestrarapp á íslensku fyrir börn. Appið er vefapp (PWA) sem virkar án nettengingar og er sett upp á spjaldtölvu eða síma með „Bæta á heimaskjá“.

## Skrár

| Skrá | Hlutverk |
|---|---|
| `index.html` | Heimasíðan sem tekur á móti fólki á lestrarstund.github.io, með „Opna appið“ og „Sækja appið“ |
| `assets/` | Myndir á heimasíðunni (skjámyndir úr appinu og myndskreytingar úr sögunum) |
| `app/index.html` | Allt appið: útlit, sögur, myndir og virkni í einni skrá. Opnast á lestrarstund.github.io/app/ |
| `app/myndir/` | Vatnslitamyndir (WebP), ein mappa fyrir hverja bók, t.d. `app/myndir/refur7/`, með einni mynd fyrir hverja síðu og `kapa.webp` fyrir bókasafnið. Myndir jóladagatalsins eru í `app/myndir/jol/` og myndir velkomnaskjásins í `app/myndir/velkomin/` |
| `sw.js` | Service worker sem geymir heimasíðuna og appið svo þau virki án nets |
| `manifest.webmanifest` | Nafn, litir og tákn appsins á heimaskjá. Appið opnast í `app/` |
| `tolfraedi.html` | Vísar á falda tölfræðisíðu umsjónarmanns í appinu (`app/#tolfraedi`) |
| `firestore.rules` | Aðgangsreglur fyrir gagnagrunninn í Firebase |
| `PERSONUVERND.md`, `SKILMALAR.md` | Drög að persónuverndarstefnu og notkunarskilmálum (sömu textar eru í appinu og á heimasíðunni) |
| `icon-*.png`, `apple-touch-icon.png` | Tákn appsins |

Ef appið er opnað af heimaskjánum, líka á tækjum þar sem það var sett upp áður en heimasíðan kom, fer það beint í `app/`.

## Keyra á eigin tölvu

Keyrðu lítinn vefþjón í möppunni (þarf fyrir offline-virknina og Firebase) og opnaðu svo slóðina sem hann gefur upp. Heimasíðan er á `/` og appið á `/app/`:

```
npx serve .
```

## Útgáfa

Síðan er birt með GitHub Pages úr `main`. Ný útgáfa fer sjálfkrafa í loftið í hvert sinn sem breyting er sett inn á `main`.

Þegar `app/index.html` breytist þarf að hækka útgáfunúmerið á þessum stöðum, annars getur tækið haldið áfram að sýna gömlu útgáfuna:

- `Lestrarstund · útgáfa 72` í `app/index.html`. Það sést neðst á velkomnaskjánum og í stillingum.
- `const V='lestrarstund-v72'` efst í `sw.js` (t.d. `v72` → `v73`).
- `const APPV=` í `app/index.html`. Það er útgáfunúmerið sem fylgir villutilkynningum.

Þegar heimasíðan breytist þarf líka að hækka númerið í `sw.js`.

Tölurnar á heimasíðunni (t.d. „113 sögur“) eru skrifaðar inn í `index.html`. Uppfærðu þær þegar sögum fjölgar.

## Myndir og kort

- Vatnslitamyndirnar í `app/myndir/` eru gerðar með gervigreind og skoðaðar á móti textanum á hverri síðu. Bækurnar frá útgáfu 72 og myndir velkomnaskjásins eru gerðar með opnu myndgerðarlíkani með Apache 2.0-leyfi.
- Strandlínur ferðakortanna (`ISLCOAST` og `WLAND` í `app/index.html`) eru úr [Natural Earth](https://www.naturalearthdata.com/), sem er í almannaeigu.

## Aðgangar foreldra (Firebase)

Appið virkar án aðgangs. Þá eru öll gögn aðeins á tækinu. Foreldrar geta stofnað aðgang og samstillt gögnin á milli tækja.

Firebase er þegar tengt (verkefnið `lestrarstund`) og stillingarnar eru í `const FB_CONFIG=` í `app/index.html`. Ef appið er sett upp á öðru Firebase-verkefni, eða ef `FB_CONFIG` er sett aftur á `null` svo appið virki eingöngu á tækinu, eru skrefin þessi:

1. Farðu á [console.firebase.google.com](https://console.firebase.google.com) og stofnaðu nýtt verkefni (t.d. `lestrarstund`). Slökktu á Google Analytics, appið notar það ekki.
2. **Authentication** → *Get started* → *Sign-in method*: kveiktu á **Email/Password** og **Google**.
3. **Authentication** → *Settings* → *Authorized domains*: bættu við léninu sem appið er á, t.d. `lestrarstund.github.io`, og eigin léni ef það er til.
4. **Firestore Database** → *Create database* → *Production mode*. Veldu staðsetningu í Evrópu, t.d. `europe-west1` (Belgía). Þetta er ekki hægt að breyta seinna.
5. **Firestore Database** → *Rules*: afritaðu innihald `firestore.rules` yfir það sem er þar og ýttu á *Publish*.
6. **Project settings** (tannhjólið) → *Your apps* → veldu vefapp (`</>`), gefðu því nafn og afritaðu `firebaseConfig`.
7. Opnaðu `app/index.html`, leitaðu að `const FB_CONFIG=` og settu nýju stillingarnar inn í staðinn, t.d.:

   ```js
   const FB_CONFIG={apiKey:"…",authDomain:"lestrarstund.firebaseapp.com",projectId:"lestrarstund",appId:"…"};
   ```

   Þessar stillingar eru ekki leyndarmál. Aðgangsreglurnar í skrefi 5 eru það sem verndar gögnin.
8. Hækkaðu útgáfunúmerið í `sw.js` og settu breytinguna inn.

### Hvernig gögnin eru geymd

- `users/{uid}` vísar á fjölskyldu foreldrisins.
- `families/{fid}` geymir lista af foreldrum (`members`).
- `families/{fid}/parts/{hluti}` geymir gögnin: `shared` (krukka, jóladagatal, PIN sem hash og aðrar sameiginlegar stillingar), `ubooks`, `made` og eitt skjal fyrir hvern lesanda (`p_p7`, `p_p9`, `p_u…`). Þannig getur hvert barn lesið á sínu tæki án þess að tækin skrifi yfir gögn hvors annars.
- `invites/{kóði}` geymir boðskóða sem gilda í 7 daga.
- Upptökur barnanna eru aldrei sendar í skýið. Þær eru aðeins í IndexedDB á tækinu.

Appið hleður Firebase-forritasöfnunum (útgáfa 13.1.0) frá `www.gstatic.com` aðeins ef `FB_CONFIG` er stillt.

### Nafnlaus tölfræði og villutilkynningar

Ef `FB_CONFIG` er stillt sendir appið líka nafnlausa talningu í Firestore, hvort sem foreldri er með aðgang eða ekki. Þetta er sent beint gegnum REST, án Firebase-safnanna. Ekkert nafn, auðkenni, aðgangur eða tæki fylgir.

- `storyStats/{saga}` telur hve oft saga var byrjuð og kláruð, eftir aldurshópi. Undirsöfnin `ends/{síða}` og `quits/{síða}` telja hvaða endi var náð og á hvaða síðu var hætt. Sögur úr Sögusmiðjunni eru ekki taldar.
- `usage/{ÁÁÁÁ-MM-DD}` telur tæki sem opnuðu appið (`dev`), með aðgang (`acc`), sem lásu síðu (`read`) og ný tæki (`newdev`). Hvert tæki hækkar hvern teljara í mesta lagi einu sinni á dag.
- `usageDim/{ÁÁÁÁ-MM-DD}` skiptir notkuninni nánar fyrir stjórnborðið. Einu sinni á dag á tæki: stýrikerfi (`os_ios` …), gerð tækis (`t_simi`, `t_spjald`, `t_tolva`), vafri (`b_safari` …), útgáfa (`v66`) og hvort appið er opnað af heimaskjá (`pwa`). Þegar lesið er: klukkustund (`h0`–`h23`) og aldurshópur (`a5`, `a7`, `a9`). Fyrir hverja lestrarstund: `ses`, valin lengd (`m5`–`m60`) og `full` ef allur tíminn var lesinn. Hver skrif hækka einn teljara og nefna hann í reitnum `k`, og reglurnar leyfa aðeins teljara á listanum í `dimOk()`.
- `errors/` geymir stuttar villutilkynningar: villuboð, skrá og línu, útgáfu appsins, tegund vafra, gerð tækis, dagsetningu og skjá. Í mesta lagi 5 í hverri heimsókn.

Aðgangsreglurnar leyfa aðeins að hækka teljarana um einn. Aðeins umsjónarmaður má lesa gögnin, og það gerir hann á tölfræðisíðunni (`tolfraedi.html`). Netfang umsjónarmanns er í `STATS_ADMIN` í `app/index.html` og í `isAdmin()` í `firestore.rules`.

Á stjórnborðinu er hægt að velja tímabil (7, 30 eða 90 daga eða allt) og sækja allar tölurnar sem Markdown-skrá með JSON neðst (hnappurinn „Sækja gögn“).

Talningin í `storyStats`, `usage` og `usageDim` er ekki send þegar appið keyrir á `localhost`, en villutilkynningar eru sendar þaðan líka.

## Lykilorð foreldra

Foreldrar velja sitt eigið fjögurra stafa lykilorð. Það er geymt sem hash og samstillt á milli tækja. Eftir 5 rangar tilraunir læsist það tímabundið. Á eldri tækjum sem hafa ekki valið lykilorð gildir sjálfgefna lykilorðið þar til því er breytt í *Stillingar → Aðgangur*.

## Áður en appið er opnað almenningi

- Fylla út allt í [HORNKLOFUM] í `PERSONUVERND.md`, `SKILMALAR.md` og sama texta í `index.html` og `app/index.html` (leitaðu að `const LEGAL=` í báðum).
- Láta lögfræðing lesa textana yfir.
- Prófa nýskráningu, innskráningu á öðru tæki, boðskóða og eyðingu aðgangs með prufuaðgöngum.
