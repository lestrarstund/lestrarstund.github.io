# Lestrarstund

Gagnvirkt lestrarapp á íslensku fyrir börn. Þetta er vefapp (PWA) sem virkar án nettengingar og er sett upp á spjaldtölvu eða síma með „Bæta á heimaskjá“. Nánari lýsing er í `README.md`.

Allur texti sem notendur sjá er á íslensku. Skrifaðu nýjan texta, athugasemdir í kóða og commit-skilaboð líka á íslensku.

## Skrár

- `index.html`: heimasíðan á lestrarstund.github.io, með „Opna appið“ og „Sækja appið“. Myndirnar hennar eru í `assets/` (`sci-*` og `xmas-*` eru kápumyndir bókanna, 800×480).
- `app/index.html`: allt appið í einni skrá (útlit, sögur, myndir og virkni). Opnast á `/app/`.
- `app/myndir/`: vatnslitamyndir (WebP, 1600×960 eða 1440×864, og 1200×720 í eldri bókum sem fengu nýjar myndir), ein mappa fyrir hverja bók (`jol/` fyrir dagatalið, `velkomin/` fyrir velkomna- og upphafsskjáinn). Senan sýnir myndina með `mynd()` og snertisvæðin eru merkt með `hitR()`. Í nýrri bókum er líka `kapa.webp` (520×312) fyrir bókasafnið.
- `sw.js`: service worker sem vistar heimasíðuna og appið svo þau virki án nets.
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`: nafn, litir og tákn appsins á heimaskjá. Appið opnast í `app/`.
- `tolfraedi.html`: vísar á tölfræðisíðuna í appinu (`#tolfraedi`).
- `firestore.rules`: aðgangsreglur fyrir Firestore.
- `PERSONUVERND.md`, `SKILMALAR.md`: drög að persónuverndarstefnu og skilmálum.

Það er ekkert build-skref, enginn pakkastjóri og engin próf. Skrárnar eru birtar eins og þær eru með GitHub Pages úr `main`.

## Að vinna í `app/index.html`

Skráin er um 11.000 línur og 1,8 MB. Ekki lesa hana alla í einu. Leitaðu frekar að kaflamerkjunum og lestu bara þann hluta sem á við:

```bash
grep -n '^/\* [=-]\{5,\}' app/index.html
```

Helstu kaflar, í þessari röð:

- CSS, þar á meðal útlit A–D á lesskjánum og hreyfingar.
- Myndir teiknaðar með kóða: persónubankinn, leikirnir og eldri senur. Allar bækur eru komnar með vatnslitamyndir, svo `bokG` og `bokSC` neðar í skránni koma í stað gömlu senanna.
- `const STORIES={...}` (kaflinn „Sögurnar“) og síðan fleiri sögulotur sem bætast við á eftir. Hver síða er búin til með `P(text, scene, choices, q, ev, x)`.
- Geymsla, aðgangar (PIN, samstilling, Firebase) og nafnlaus talning.
- Viðmótið: Heim, Lestur, Spurningar, Foreldrasvæði og viðbætur (krukka, orðabanki, upptökur, heimalestur o.fl.).

Fylgdu mynstrinu sem er fyrir í kaflanum sem þú breytir. Nýjar sögur fara í nýjan kafla með kaflamerki í sama stíl.

**Aðgengi:** allur texti á að standast WCAG AA um birtuskil, bæði í ljósu og dökku þema. `--accent` er fyrir texta, línur og tákn en `--accent-fill` fyrir fleti með hvítum texta. Bækur fá heiti fyrir skjálesara úr `cardLbl(st)` og myndir á lestrarsíðum lýsingu úr `ev` síðunnar.

### Nýjar sögur

- **Sannar íþróttasögur** (`group:'b'`) verða að vera byggðar á staðreyndum sem hægt er að treysta. Ekki skrifa um atburði sem þú ert ekki viss um.
- **Leikmenn sem eru þegar komnir:** Haaland, Ronaldo, Messi, Salah, Vinícius Júnior (7 ára), Mbappé, Lamine Yamal, Bellingham, Harry Kane (9 ára) og Cole Palmer (7 ára). Veldu aðra leikmenn svo sögurnar endurtaki sig ekki.
- **Orðakistan:** erfið orð eru merkt `{orð|skýring}` í textanum. Þau fara í orðabankann þegar barnið ýtir á þau.
- **Atkvæðaskipting:** löng orð skiptast sjálfkrafa eftir reglunum í `sylRule`. Samsett orð þurfa orðamörk í `SYLB` (t.d. `'bíl|skúr'`) og erlend nöfn fasta skiptingu í `SYLF`. Farðu yfir skiptingu allra langra orða í nýrri sögu áður en hún er gefin út.
- **Bókartitlar:** orð með 11 stafi eða fleiri í titli fær orðamörk í `TTLB` (t.d. `'sleða|hundurinn'`) svo bandstrikið á kápunni lendi rétt. `fitTitles` minnkar letrið ef titillinn rúmast ekki.
- **Vatnslitabækur:** `bokSC('mappa','síða1 síða2 …',litur,{síða:()=>hitR(…)})` skráir allar senur bókarinnar (`v_<síða>` og kápuna `v_cv_<mappa>`). `LIFA` gefur mynd létta hreyfingu (snjór, regn, stjörnur, loftbólur eða fræ). Rétta snertisvæðið heitir `goal` og þarf að koma síðast, á eftir minnst einu röngu.
- **Eldri bækur með nýjum myndum:** `bokG('bók','sena1 sena2 …',litur,{…})` virkar eins og `bokSC` en senurnar halda gömlu nöfnunum (án `v_`) og svör verkefnanna haldast óbreytt. Myndin heitir eins og senan.
- **Jólasögur:** `xmas:true` á sögunni. Þær sjást aðeins frá 1. desember til og með 6. janúar, eins og jóladagatalið (`xmasSeason`, `xmasHid`). Í nóvember lætur appið hvern lesanda vita einu sinni að þær séu væntanlegar (`xmasNews`). Notaðu `xmasHid(st)` þegar sögur eru taldar upp á nýjum stað fyrir börnin.
- **Fróðleiksmoli:** `fact:['Vissir þú?','…']` á sögunni birtist á umbunarskjánum. Fyrirsögnin getur líka verið „Prófaðu heima“, „Prófaðu úti“ eða „Mundu“. Molarnir í eldri sögunum eru saman í einum lista á eftir sögulotunum.
- **Sagnafjöldi:** tölurnar á heimasíðunni (`index.html`) telja ekki daga jóladagatalsins né Bankaránið.

## Þegar breytingar eru settar inn

1. Ef `app/index.html` breytist þarf að hækka útgáfunúmerið á tveimur stöðum, annars geta tækin haldið áfram að sýna gömlu útgáfuna:
   - „útgáfa N“ í `app/index.html`. Það sést neðst á velkomnaskjánum og í stillingum. Leitaðu að `útgáfa ` og hækkaðu nýjasta númerið, ekki gömul númer í athugasemdum eins og „Hreyfingar (útgáfa 43)“.
   - `const V='lestrarstund-vN'` efst í `sw.js`.
   - `const APPV=` í `app/index.html`, sem fylgir villutilkynningum.
2. Ef heimasíðan breytist þarf líka að hækka númerið í `sw.js`.
3. Ef sögum fjölgar þarf að uppfæra tölurnar á heimasíðunni (t.d. „113 sögur“) sem eru skrifaðar beint inn í `index.html`.
4. Ef ný skrá á að virka án nets þarf að bæta henni í `CORE` í `sw.js`. Nýjar myndir í `app/myndir/` fara í `BOOKS` í `sw.js`, ein lína fyrir hverja möppu. Þær eru sóttar í rólegheitum eftir að appið er opnað og geymdar í sérstöku safni sem helst á milli útgáfa, svo ef mynd er breytt þarf hún nýtt skráarnafn.
5. Nýjar sögur eru kynntar með `LIBNEWS` í `app/index.html`. Þær birtast í glugga þegar appið er opnað, á hillunni „Nýjar sögur“ og með merkinu „Nýtt“. Færðu eldri lotuna fremst í `LIBNEWS_PREV`.
6. Settu útgáfunúmerið í commit-skilaboðin, t.d. „… (útgáfa 63)“.

## Keyra á eigin tölvu

Það þarf vefþjón (vegna service worker og Firebase), ekki `file://`:

```bash
npx serve .
```

Heimasíðan er á `/` og appið á `/app/`.

## Firebase og gögn

- Appið virkar án aðgangs. Þá eru öll gögn aðeins á tækinu.
- Firebase er tengt (verkefnið `lestrarstund`). Stillingarnar eru í `const FB_CONFIG=` í `app/index.html`. Þær eru ekki leyndarmál því það eru reglurnar í `firestore.rules` sem vernda gögnin.
- Firebase-söfnin (útgáfa 13.1.0) eru aðeins hlaðin frá `www.gstatic.com` ef `FB_CONFIG` er stillt.
- Gagnauppbygging:
  - `users/{uid}` vísar á fjölskyldu foreldrisins.
  - `families/{fid}` geymir lista af foreldrum (`members`).
  - `families/{fid}/parts/{hluti}` geymir gögnin: `shared` (krukka, jóladagatal, PIN sem hash), `ubooks`, `made` og eitt skjal fyrir hvern lesanda (`p_p7`, `p_p9`, `p_u…`). Þannig skrifa tæki ekki yfir gögn hvors annars.
  - `invites/{kóði}` geymir boðskóða sem gilda í 7 daga.
- Ef gagnauppbyggingin breytist þarf að uppfæra `firestore.rules` til samræmis. Reglurnar eru settar inn handvirkt í Firebase-stjórnborðinu, svo segðu notandanum frá því.

## Persónuvernd

Þetta er app fyrir börn. Gættu sérstaklega að eftirfarandi:

- Upptökur barnanna mega aldrei fara í skýið. Þær eru aðeins í IndexedDB á tækinu.
- Talning á notkun (`storyStats`, `usage`, `usageDim`) og villutilkynningar (`errors`) eru nafnlausar. Ekki bæta við auðkennum, nöfnum eða öðrum persónuupplýsingum.
- Ekki bæta við rakningu, auglýsingum eða þjónustu þriðja aðila (t.d. Google Analytics).
- Lykilorð foreldra er fjögurra stafa PIN, geymt sem hash og samstillt á milli tækja. Það læsist tímabundið eftir 5 rangar tilraunir.

## Lagatextar

Sami texti er á þremur stöðum og þarf að haldast í samræmi:

- `PERSONUVERND.md` og `SKILMALAR.md`
- `const LEGAL=` í `index.html`
- `const LEGAL=` í `app/index.html`

Það sem er í [HORNKLOFUM] á eftir að fylla út áður en appið er opnað almenningi.
