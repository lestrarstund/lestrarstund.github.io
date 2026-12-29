const V='lestrarstund-v72';
// Heimasíðan er í ./ og appið í ./app/
const CORE=['./','./index.html','./app/','./app/index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
// Teiknaðar myndir í bókunum og jóladagatalinu, ein lína fyrir hverja möppu í app/myndir/. Þær eru geymdar í sérstöku
// safni (PV) sem helst á milli útgáfa, svo ný útgáfa sækir aðeins myndir sem vantar. Ef mynd er breytt þarf hún því að fá
// nýtt skráarnafn. Myndir sem eru ekki á listanum eru teknar úr safninu.
const PV='lestrarstund-myndir';
const BOOKS={
  velkomin:'flug flug_b land land_nott kista',
  refur7:'rf_den rf_out rf_mom rf_beach rf_play rf_puffin rf_gull rf_berries rf_snow rf_white rf_family rf_hiker',
  jol:Array.from({length:24},(_,i)=>`adv_${i+1}`).join(' '),
  fra5:'kapa fr1 fr2 fr3 fr4 fr5 fr6',
  krummi5:'kapa kr1 kr2 kr3 kr4 kr5 kr6',
  snjokarl5:'kapa sn1 sn2 sn3 sn4 sn5 sn6',
  flytur5:'kapa fl1 fl2 fl3 fl4 fl5 fl6',
  lamb5:'kapa la1 la2 la3 la4 la5 la6',
  tungl5:'kapa tu1 tu2 tu3 tu4 tu5 tu6',
  kindin7:'kapa ki1 ki2 ki3 ki4 ki5 ki6',
  bakka7:'kapa ba1 ba2 ba3 ba4 ba5 ba6a ba7a ba6b ba7b',
  bessadyr7:'kapa be1 be2 be3 be4 be5 be6 be7',
  giraffi7:'kapa gi1 gi2 gi3a gi3b gi4 gi5 gi6a gi6b gi7',
  eldflaug7:'kapa el1 el2 el3 el4a el4b el5 el6',
  selur7:'kapa se1 se2 se3a se3b se4 se5 se6 se7',
  flaska7:'kapa fs1 fs2 fs3 fs4 fs5 fs6',
  mary9:'kapa ma1 ma2 ma3 ma4 ma5 ma6 ma7',
  togo9:'kapa to1 to2 to3 to4 to5 to6 to7',
  mars9:'kapa mr1 mr2 mr3 mr4 mr5 mr6 mr7',
  mammut9:'kapa mm1 mm2 mm3 mm4 mm5 mm6 mm7',
  hakarl9:'kapa ha1 ha2 ha3 ha4 ha5 ha6 ha7',
  kafbatur9:'kapa kb1 kb2 kb3 kb4 kb5a kb5b kb6 kb7 kb8a kb8b kb9',
  ormur9:'kapa or1 or2 or3 or4 or5a or6a or5b or6b or7 or8',
  yamal:'kapa y9_mataro y9_photo y9_304 y9_masia y9_hotel y9_debut y9_euro y9_ten y9_wc y9_e1 y9_e2 y9_e3 y9_street y9_post y9_trivela y9_nico y9_tv y9_shirts',
  stafir1:'bak1 bak2 k_api k_blad k_el k_anamadkur k_is k_ostur k_thyrla k_bolti k_peysa k_diskur k_vettlingur k_gulrot k_ugla k_epli k_aer k_mus k_iglu k_tre k_sol k_fiskur k_hus k_jardarber k_lykill k_lax k_kottur k_nammi k_yddari k_olifa k_regnhlif k_ond k_ur k_ysa',
  mbappe:'kapa b9_bondy b9_poster b9_coach b9_academy b9_map b9_monaco b9_psg b9_wc18 b9_wc22 b9_real b9_boot b9_kids b9_speed b9_lang b9_france b9_celebrate b9_cl b9_ligue',
  haaland:'kapa h_leeds h_jump h_bryne h_molde h_sports h_salzburg h_yellow h_city h_norway h_treble h_wc h_zen',
  messi:'kapa m_rosario m_celia m_newells m_small m_napkin m_masia m_piggy m_barca m_arg m_ballon m_wc22 m_miami',
  ronaldo:'kapa c_madeira c_bee c_birds c_lisbon c_train c_united c_siuu c_real c_portugal c_ballon c_euro c_nassr',
  salah:'kapa sa_village sa_bus sa_tv sa_europe sa_left sa_lfc sa_cl19 sa_2020 sa_egypt sa_2025 sa_nagrig sa_kneel',
  vini:'kapa vi_brazil vi_futsal vi_fla vi_wait vi_mara vi_ucl22 vi_seven vi_ucl24 vi_dance vi_best vi_school vi_brasil',
  palmer:'kapa pa_home pa_academy pa_super pa_chelsea pa_cold pa_mutd pa_bri pa_euro24 pa_ecl pa_award pa_pen pa_cwc',
  bellingham:'kapa be_home be_bros be_debut be_22 be_bvb be_pokal be_qatar be_rma be_five be_double be_over be_shoulder be_wc26 be_mid be_never be_awards be_mentors be_hey',
  kane:'kapa ka_home ka_no ka_hero ka_spurs ka_loans ka_debut ka_boots ka_wc18 ka_ucl19 ka_spursrec ka_engrec ka_bayern ka_euros ka_title ka_pass ka_never ka_dogs ka_nfl',
  island:'kapa i9_hall i9_coaches i9_qual i9_clap i9_group i9_england i9_captain i9_france i9_russia i9_home i9_save i9_legacy i9_gylfi i9_laugardalur i9_team i9_abroad i9_plane i9_anthem',
  handbolti:'kapa h9_tv h9_rules h9_olafur h9_gudjon h9_snorri h9_beijing h9_bjorgvin h9_spain h9_storasta h9_silver h9_welcome h9_bronze h9_record h9_gisli h9_omar h9_euro26 h9_coach h9_bjorgvin26',
  karfa9:'kapa k9_court k9_petur k9_rules k9_hlynur k9_aegir k9_berlin k9_craig k9_martin k9_farm k9_tryggvi k9_helsinki k9_qualify k9_stjarnan k9_katowice k9_orri k9_future k9_cup k9_town',
  stjarnan:'kapa sj_title sj_aegir sj_orri sj_hlynur sj_hilmar sj_game sj_practice sj_trophy sj_national sj_party sj_kids sj_tv',
  stelpur:'kapa sk_first sk_goal1 sk_comeback sk_euro09 sk_margret sk_2013 sk_dagny sk_sara sk_2017 sk_comebacksara sk_sveindis sk_2022 sk_penalty sk_glodis sk_2025 sk_flowers sk_five sk_kids',
  dreki:'kapa d_sad d_hide d_owl d_twoCaves d_paths d_cave d_caveTalk d_caveBubbles d_dragonsCome d_caveWin d_friends d_glow',
  geimur:'kapa g_yardTorch g_panel g_yardBibi g_wish g_rocks g_crater g_rabbit g_bulbDrag g_rocksSwitch g_win g_torchWin g_winJump',
  risa:'kapa r_barn r_hatchAfi r_hatch r_food r_hide r_hills r_map r_fog r_falls r_mom r_visit r_ride',
  lundar:'kapa s_beach s_lasi s_map s_row s_whale s_holes s_cliffX s_dig s_crab s_choco s_captain s_shells',
  draugur:'kapa d9_sleep d9_teacher d9_hall d9_attic d9_clues d9_organ d9_jon d9_kittens d9_window d9_e1 d9_e2 d9_e3 d9_story d9_clock d9_floor d9_staff d9_brave d9_shadows',
  leikur7:'kapa lk_room lk_kitchen lk_garden lk_team lk_field lk_defend lk_pass lk_goal lk_lilja lk_huddle lk_medal lk_car',
  velmenni:'kapa r9_robot r9_code r9_sensor r9_bonk r9_paint r9_gym r9_wire r9_run r9_think r9_silver r9_gold r9_fast r9_dance r9_battery r9_amma r9_video r9_card r9_night',
  fotbolti:'kapa f_room f_roomSearch f_gardenFind f_run f_bike f_warm f_amma f_dribble f_pass f_win f_winTeam f_header',
  danacup:'kapa dc_air dc_window dc_tomas dc_school dc_parade dc_dane dc_bra dc_train dc_canteen dc_nor dc_disa dc_capt dc_beach dc_award dc_disco dc_cup dc_home dc_letter',
  skidi:'kapa ski_car ski_school ski_lift ski_run ski_snowman ski_steep ski_help ski_snowy ski_joi ski_cocoa ski_last ski_award',
  handbolti7:'kapa hb_hall hb_warm hb_court hb_def hb_corner hb_shot hb_pass hb_pen hb_bench hb_save hb_draw hb_friend',
  fyrirlidi:'kapa fy_band fy_pack fy_amma fy_ferry fy_island fy_halftime fy_rules fy_disa fy_rain fy_penalty fy_post fy_show fy_diary fy_board fy_bench fy_cup fy_fair fy_home',
  fyrirlidi2:'kapa f2_gym f2_welcome f2_rules f2_trick f2_bench f2_loss f2_watch f2_signals f2_snow f2_goal f2_breathe f2_semi f2_fair f2_final f2_band f2_pens f2_mvp f2_letter',
  hvolpur:'kapa hp_street hp_gate hp_oli hp_play hp_shop hp_pond hp_listen hp_found hp_wet hp_hero hp_snack hp_bell',
  skoli7:'kapa sk_yard sk_swing sk_hook sk_draw sk_lib sk_gym sk_lunch sk_friends sk_home sk_note',
  utilega7:'kapa ut_jeep ut_tent ut_river ut_peak ut_cave ut_grill ut_rain ut_sleep ut_photo ut_rainbow',
  sund7:'kapa sn_pool sn_warm sn_coach sn_race sn_relay sn_cheer sn_board sn_hug sn_podium sn_ice',
  sjo:'kapa k_deck k_sail k_bassi k_storm k_octo k_palms k_cave k_dig k_monkey k_gold k_book k_pearl',
  eldfjall:'kapa f9_quake f9_seis f9_map f9_drone f9_control f9_erupt f9_wall f9_dronefly f9_sample f9_sheep f9_school f9_newland f9_moss f9_lagoon f9_gps f9_pack f9_nightdog f9_stones kria',
  geimstod:'kapa s9_arrive s9_float s9_window s9_food s9_lab s9_walk s9_control s9_sleep s9_call s9_tall s9_aurora s9_splash s9_gym s9_water s9_spin s9_flame s9_letter s9_iceland',
  vitinn:'kapa v_night v_amma v_book v_door v_harbor v_stones v_window v_stairs v_dusk v_silja v_gunnar v_raven v_plan v_sigga v_scope v_radio v_boots v_night2',
  leifur:'kapa le_greenland le_ice le_farm le_bjarni le_ship le_horse le_knorr le_helluland le_markland le_salmon le_houses le_tyrkir le_explore le_vinland le_skerry le_lucky le_canada le_statue',
  bankaranid:'kapa bk_c1 bk_c2 bk_c3 bk_c4 bk_c5',
  solkerfi:'kapa so_balc so_sun so_earth so_hot so_mars so_jup so_sat so_ice so_moon so_light so_steps so_eight',
  askja:'kapa as_road as_amma as_pumice as_moonlike as_geo as_neil as_lake as_apollo as_rocks as_play as_hut as_artemis as_mars as_museum as_think as_book as_skip as_photo',
  nordurljos:'kapa nl_out nl_sun nl_cam nl_field nl_colors nl_amma nl_south nl_dark nl_listen nl_corona nl_flare nl_snow nl_cocoa nl_letter nl_late nl_school nl_phone nl_magnet',
  surtsey:'kapa su_boat su_radio su_under su_name su_lava su_plant su_sci su_birds su_tomato su_seal su_spider su_shrink su_unesco su_heimaey su_chain su_eldh su_count su_future',
  ovedrid:'kapa ov_radio ov_sheep ov_prep ov_count ov_dark ov_storm ov_phone ov_fence ov_eyes ov_free ov_jeep ov_kitchen ov_barn ov_night ov_morning ov_name ov_rescue ov_igloo',
  vatnsdropi7:'kapa sci_vd1 sci_vd2 sci_vd3 sci_vd4 sci_vd5 sci_vd6',
  landnam:'kapa l_museum l_ship l_beach l_pillars l_carry l_steam l_house l_runes l_sunstone l_e1 l_e2 l_e3 l_horses l_night l_falcon l_rain l_ship2 l_beach2',
  hvalir:'kapa hv_boat hv_blow hv_mom hv_tail hv_minke hv_song hv_jump hv_blue hv_puff hv_krill hv_orca hv_museum',
  byfluga7:'kapa sci_bf1 sci_bf2 sci_bf3 sci_bf4 sci_bf5 sci_bf6',
  tre7:'kapa sci_tr1 sci_tr2 sci_tr3 sci_tr4 sci_tr5 sci_tr6',
  kolkrabbi9:'kapa sci_kk1 sci_kk2 sci_kk3 sci_kk4 sci_kk5 sci_kk6',
  solskjoldur9:'kapa sci_ss1 sci_ss2 sci_ss3 sci_ss4 sci_ss5 sci_ss6',
  sveppanet9:'kapa sci_sv1 sci_sv2 sci_sv3 sci_sv4 sci_sv5 sci_sv6',
  kria7:'kapa sci_kr1 sci_kr2 sci_kr3 sci_kr4 sci_kr5',
  hverir7:'kapa sci_hk1 sci_hk2 sci_hk3 sci_hk4 sci_hk5',
  dna9:'kapa sci_dn1 sci_dn2 sci_dn3 sci_dn4 sci_dn5 sci_dn6',
  flekar9:'kapa sci_fl1 sci_fl2 sci_fl3 sci_fl4 sci_fl5 sci_fl6',
  refur7b:'kapa mv_white mv_mouse mv_cache mv_ptarmigan mv_seal mv_aurora mv_storm mv_paws mv_loa mv_spring mv_home mv_newden',
  kisa5:'kapa b5_k1 b5_k2 b5_k3 b5_k4 b5_k5',
  karfa5:'kapa b5_c1 b5_c2 b5_c3 b5_c4 b5_c5',
  vedur5:'kapa b5_v1 b5_v2 b5_v3 b5_v4 b5_v5',
  dyr5:'kapa b5_d1 b5_d2 b5_d3 b5_d4 b5_d5',
  litir5:'kapa b5_li1 b5_li2 b5_li3 b5_li4 b5_li5',
  telja5:'kapa b5_t1 b5_t2 b5_t3 b5_t4 b5_t5',
  arstidir5:'kapa b5_a1 b5_a2 b5_a3 b5_a4 b5_a5',
  matur5:'kapa b5_m1 b5_m2 b5_m3 b5_m4 b5_m5',
  jol5:'kapa b5_j1 b5_j2 b5_j3 b5_j4 b5_j5',
  fjara5:'kapa b5_f1 b5_f2 b5_f3 b5_f4 b5_f5',
  geitur7:'kapa ft_gt1 ft_gt2 ft_gt3 ft_gt4 ft_gt5 ft_gt6',
  raudhetta7:'kapa ft_rh1 ft_rh2 ft_rh3 ft_rh4 ft_rh5 ft_rh6',
  grisir7:'kapa ft_pg1 ft_pg2 ft_pg3 ft_pg4 ft_pg5 ft_pg6',
  mjallhvit7:'kapa ft_mj1 ft_mj2 ft_mj3 ft_mj4 ft_mj5 ft_mj6',
  hans7:'kapa ft_hg1 ft_hg2 ft_hg3 ft_hg4 ft_hg5 ft_hg6',
  geitur9:'kapa ft_gt7 ft_gt8 ft_gt9 ft_gt10 ft_gt11 ft_gt12',
  grisir9:'kapa ft_pg7 ft_pg8 ft_pg9 ft_pg10 ft_pg11 ft_pg12',
  bokasafn9:'kapa bs_note bs_rosa bs_think bs_clock bs_pc bs_shelf bs_rosa2 bs_chest bs_reveal bs_capsule',
  hestar9:'kapa he_farm he_brush he_gaits he_river he_hill he_lead he_mare he_reunite he_tolt he_home',
  bakstur9:'kapa ba_kitchen ba_book ba_invent ba_oven ba_burnt ba_deco ba_box ba_win ba_pretty ba_jon',
  stekkjastaur7:'kapa jx_ss1 jx_ss2 jx_ss3 jx_ss4 jx_ss5 jx_ss6',
  piparkokur7:'kapa jx_pk1 jx_pk2 jx_pk3 jx_pk4 jx_pk5 jx_pk6',
  hreindyr7:'kapa jx_hr1 jx_hr2 jx_hr3 jx_hr4 jx_hr5 jx_hr6',
  skata7:'kapa jx_sk1 jx_sk2 jx_sk3 jx_sk4 jx_sk5 jx_sk6',
  jolapakki9:'kapa jx_pp1 jx_pp2 jx_pp3 jx_pp4 jx_pp5 jx_pp6',
  solstodur9:'kapa jx_so1 jx_so2 jx_so3 jx_so4 jx_so5 jx_so6',
  threttandi9:'kapa jx_th1 jx_th2 jx_th3 jx_th4 jx_th5 jx_th6',
  jolakottur7:'kapa jx_jk1 jx_jk2 jx_jk3 jx_jk4 jx_jk5 jx_jk6',
  laufabraud9:'kapa jx_lb1 jx_lb2 jx_lb3 jx_lb4 jx_lb5 jx_lb6 jx_lb7',
  raudhetta9:'kapa ft_rh7 ft_rh8 ft_rh9 ft_rh10 ft_rh11 ft_rh12',
  mjallhvit9:'kapa ft_mj7 ft_mj8 ft_mj9 ft_mj10 ft_mj11 ft_mj12',
  hans9:'kapa ft_hg7 ft_hg8 ft_hg9 ft_hg10 ft_hg11 ft_hg12',
  bukolla7:'kapa ft_bk1 ft_bk2 ft_bk3 ft_bk4 ft_bk5 ft_bk6',
  bukolla9:'kapa ft_bk7 ft_bk8 ft_bk9 ft_bk10 ft_bk11 ft_bk12',
  gryla9:'kapa jx_gr1 jx_gr2 jx_gr3 jx_gr4 jx_gr5 jx_gr6 jx_gr7',
};
const BID=3500;
const PICS=Object.entries(BOOKS).flatMap(([b,n])=>n.split(' ').map(x=>`./app/myndir/${b}/${x}.webp`));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{const keep=new Set(PICS.map(u=>new URL(u,location).href));
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==PV).map(k=>caches.delete(k))))
    .then(()=>caches.open(PV)).then(c=>c.keys().then(ks=>Promise.all(ks.filter(k=>!keep.has(k.url)).map(k=>c.delete(k)))))
    .then(()=>self.clients.claim()))});
// Myndirnar eru sóttar í rólegheitum eftir að appið er opnað, tvær í einu, svo þær tefji hvorki uppsetningu né lestur.
// Appið sendir {pics:[möppur]} með bókum lesandans fremst í röðinni. Það sem ekki næst er sótt næst þegar appið er opnað.
// Á farsímaneti (bara:true) eru aðeins sóttar möppurnar sem eru nefndar.
let loading=null;
const loadPics=(first,bara)=>loading||(loading=caches.open(PV).then(async c=>{
  const have=new Set((await c.keys()).map(k=>k.url)),rank=u=>{const i=first.indexOf(u.split('/')[3]);return i<0?999:i};
  const left=PICS.filter(u=>!have.has(new URL(u,location).href)&&(!bara||rank(u)<999)).sort((a,b)=>rank(a)-rank(b));let miss=0;
  const next=async()=>{while(left.length&&miss<4){const u=left.shift();await c.add(u).catch(()=>{miss++})}};
  await Promise.all([next(),next()]);
}).catch(()=>{}).then(()=>{loading=null}));
self.addEventListener('message',e=>{if(e.data&&Array.isArray(e.data.pics))e.waitUntil(loadPics(e.data.pics,!!e.data.bara))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&u.pathname.includes('/myndir/')){
    // Myndir breytast ekki, svo vistuð mynd er notuð fyrst
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(PV).then(c=>c.put(r,cp))}return res})));
  }else if(u.origin===location.origin){
    // Nýjasta útgáfa þegar net er, annars vistuð. Án nets opnast appið í /app/ og heimasíðan annars staðar.
    // Ef netið svarar ekki innan BID opnast vistaða útgáfan og sú nýja er geymd til næsta skiptis. Villusvör eru aldrei vistuð.
    const fall=u.pathname.includes('/app/')?'./app/index.html':'./index.html';
    const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp)).catch(()=>{})}return res});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(m=>m
      ?Promise.race([net.then(res=>res.ok||res.status<500?res:m,()=>m),new Promise(ok=>setTimeout(()=>ok(m),BID))])
      :net.catch(err=>{if(r.mode!=='navigate')throw err;return caches.match(fall)})));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
  }
});
