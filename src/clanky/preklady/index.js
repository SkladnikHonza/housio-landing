// GENEROVANY SOUBOR — needitovat rucne. Vytvari scripts/generuj-preklady.mjs.

import * as de_clenove_domacnosti from './de/clenove-domacnosti'
import * as de_co_nelze_uctovat_najemnikovi from './de/co-nelze-uctovat-najemnikovi'
import * as de_dan_pri_prodeji_bytu from './de/dan-pri-prodeji-bytu'
import * as de_dan_z_nemovitych_veci from './de/dan-z-nemovitych-veci'
import * as de_dane_z_pronajmu from './de/dane-z-pronajmu'
import * as de_dodatek_ke_smlouve from './de/dodatek-ke-smlouve'
import * as de_drobne_opravy from './de/drobne-opravy'
import * as de_evidencni_list from './de/evidencni-list'
import * as de_garance_najemneho from './de/garance-najemneho'
import * as de_gdpr_pronajimatel from './de/gdpr-pronajimatel'
import * as de_hypoteka_na_investicni_byt from './de/hypoteka-na-investicni-byt'
import * as de_jistota_kauce from './de/jistota-kauce'
import * as de_koupe_bytu_na_pronajem from './de/koupe-bytu-na-pronajem'
import * as de_kratkodoby_pronajem from './de/kratkodoby-pronajem'
import * as de_najemni_smlouva from './de/najemni-smlouva'
import * as de_neplatici_najemnik from './de/neplatici-najemnik'
import * as de_plisen_v_byte from './de/plisen-v-byte'
import * as de_podklady_pro_ucetni from './de/podklady-pro-ucetni'
import * as de_podnajem from './de/podnajem'
import * as de_pojisteni_pronajimaneho_bytu from './de/pojisteni-pronajimaneho-bytu'
import * as de_povinne_revize from './de/povinne-revize'
import * as de_predavaci_protokol from './de/predavaci-protokol'
import * as de_prehled_v_pronajmech from './de/prehled-v-pronajmech'
import * as de_provereni_najemnika from './de/provereni-najemnika'
import * as de_rozkaz_k_vyklizeni from './de/rozkaz-k-vyklizeni'
import * as de_souhlas_s_podnajmem from './de/souhlas-s-podnajmem'
import * as de_spolecny_najem from './de/spolecny-najem'
import * as de_trvaly_pobyt_najemnika from './de/trvaly-pobyt-najemnika'
import * as de_uzaverka_roku_pronajimatele from './de/uzaverka-roku-pronajimatele'
import * as de_vydaje_z_pronajmu from './de/vydaje-z-pronajmu'
import * as de_vynos_z_pronajmu from './de/vynos-z-pronajmu'
import * as de_vypoved_z_najmu from './de/vypoved-z-najmu'
import * as de_vyse_najemneho from './de/vyse-najemneho'
import * as de_vyuctovani_sluzeb from './de/vyuctovani-sluzeb'
import * as de_zalohy_na_sluzby from './de/zalohy-na-sluzby'
import * as de_zavady_a_opravy from './de/zavady-a-opravy'
import * as de_zvyseni_najmu from './de/zvyseni-najmu'
import * as en_clenove_domacnosti from './en/clenove-domacnosti'
import * as en_co_nelze_uctovat_najemnikovi from './en/co-nelze-uctovat-najemnikovi'
import * as en_dan_pri_prodeji_bytu from './en/dan-pri-prodeji-bytu'
import * as en_dan_z_nemovitych_veci from './en/dan-z-nemovitych-veci'
import * as en_dane_z_pronajmu from './en/dane-z-pronajmu'
import * as en_dodatek_ke_smlouve from './en/dodatek-ke-smlouve'
import * as en_drobne_opravy from './en/drobne-opravy'
import * as en_evidencni_list from './en/evidencni-list'
import * as en_garance_najemneho from './en/garance-najemneho'
import * as en_gdpr_pronajimatel from './en/gdpr-pronajimatel'
import * as en_hypoteka_na_investicni_byt from './en/hypoteka-na-investicni-byt'
import * as en_jistota_kauce from './en/jistota-kauce'
import * as en_koupe_bytu_na_pronajem from './en/koupe-bytu-na-pronajem'
import * as en_kratkodoby_pronajem from './en/kratkodoby-pronajem'
import * as en_najemni_smlouva from './en/najemni-smlouva'
import * as en_neplatici_najemnik from './en/neplatici-najemnik'
import * as en_plisen_v_byte from './en/plisen-v-byte'
import * as en_podklady_pro_ucetni from './en/podklady-pro-ucetni'
import * as en_podnajem from './en/podnajem'
import * as en_pojisteni_pronajimaneho_bytu from './en/pojisteni-pronajimaneho-bytu'
import * as en_povinne_revize from './en/povinne-revize'
import * as en_predavaci_protokol from './en/predavaci-protokol'
import * as en_prehled_v_pronajmech from './en/prehled-v-pronajmech'
import * as en_provereni_najemnika from './en/provereni-najemnika'
import * as en_rozkaz_k_vyklizeni from './en/rozkaz-k-vyklizeni'
import * as en_souhlas_s_podnajmem from './en/souhlas-s-podnajmem'
import * as en_spolecny_najem from './en/spolecny-najem'
import * as en_trvaly_pobyt_najemnika from './en/trvaly-pobyt-najemnika'
import * as en_uzaverka_roku_pronajimatele from './en/uzaverka-roku-pronajimatele'
import * as en_vydaje_z_pronajmu from './en/vydaje-z-pronajmu'
import * as en_vynos_z_pronajmu from './en/vynos-z-pronajmu'
import * as en_vypoved_z_najmu from './en/vypoved-z-najmu'
import * as en_vyse_najemneho from './en/vyse-najemneho'
import * as en_vyuctovani_sluzeb from './en/vyuctovani-sluzeb'
import * as en_zalohy_na_sluzby from './en/zalohy-na-sluzby'
import * as en_zavady_a_opravy from './en/zavady-a-opravy'
import * as en_zvyseni_najmu from './en/zvyseni-najmu'
import * as es_clenove_domacnosti from './es/clenove-domacnosti'
import * as es_co_nelze_uctovat_najemnikovi from './es/co-nelze-uctovat-najemnikovi'
import * as es_dan_pri_prodeji_bytu from './es/dan-pri-prodeji-bytu'
import * as es_dan_z_nemovitych_veci from './es/dan-z-nemovitych-veci'
import * as es_dane_z_pronajmu from './es/dane-z-pronajmu'
import * as es_dodatek_ke_smlouve from './es/dodatek-ke-smlouve'
import * as es_drobne_opravy from './es/drobne-opravy'
import * as es_evidencni_list from './es/evidencni-list'
import * as es_garance_najemneho from './es/garance-najemneho'
import * as es_gdpr_pronajimatel from './es/gdpr-pronajimatel'
import * as es_hypoteka_na_investicni_byt from './es/hypoteka-na-investicni-byt'
import * as es_jistota_kauce from './es/jistota-kauce'
import * as es_koupe_bytu_na_pronajem from './es/koupe-bytu-na-pronajem'
import * as es_kratkodoby_pronajem from './es/kratkodoby-pronajem'
import * as es_najemni_smlouva from './es/najemni-smlouva'
import * as es_neplatici_najemnik from './es/neplatici-najemnik'
import * as es_plisen_v_byte from './es/plisen-v-byte'
import * as es_podklady_pro_ucetni from './es/podklady-pro-ucetni'
import * as es_podnajem from './es/podnajem'
import * as es_pojisteni_pronajimaneho_bytu from './es/pojisteni-pronajimaneho-bytu'
import * as es_povinne_revize from './es/povinne-revize'
import * as es_predavaci_protokol from './es/predavaci-protokol'
import * as es_prehled_v_pronajmech from './es/prehled-v-pronajmech'
import * as es_provereni_najemnika from './es/provereni-najemnika'
import * as es_rozkaz_k_vyklizeni from './es/rozkaz-k-vyklizeni'
import * as es_souhlas_s_podnajmem from './es/souhlas-s-podnajmem'
import * as es_spolecny_najem from './es/spolecny-najem'
import * as es_trvaly_pobyt_najemnika from './es/trvaly-pobyt-najemnika'
import * as es_uzaverka_roku_pronajimatele from './es/uzaverka-roku-pronajimatele'
import * as es_vydaje_z_pronajmu from './es/vydaje-z-pronajmu'
import * as es_vynos_z_pronajmu from './es/vynos-z-pronajmu'
import * as es_vypoved_z_najmu from './es/vypoved-z-najmu'
import * as es_vyse_najemneho from './es/vyse-najemneho'
import * as es_vyuctovani_sluzeb from './es/vyuctovani-sluzeb'
import * as es_zalohy_na_sluzby from './es/zalohy-na-sluzby'
import * as es_zavady_a_opravy from './es/zavady-a-opravy'
import * as es_zvyseni_najmu from './es/zvyseni-najmu'
import * as fr_clenove_domacnosti from './fr/clenove-domacnosti'
import * as fr_co_nelze_uctovat_najemnikovi from './fr/co-nelze-uctovat-najemnikovi'
import * as fr_dan_pri_prodeji_bytu from './fr/dan-pri-prodeji-bytu'
import * as fr_dan_z_nemovitych_veci from './fr/dan-z-nemovitych-veci'
import * as fr_dane_z_pronajmu from './fr/dane-z-pronajmu'
import * as fr_dodatek_ke_smlouve from './fr/dodatek-ke-smlouve'
import * as fr_drobne_opravy from './fr/drobne-opravy'
import * as fr_evidencni_list from './fr/evidencni-list'
import * as fr_garance_najemneho from './fr/garance-najemneho'
import * as fr_gdpr_pronajimatel from './fr/gdpr-pronajimatel'
import * as fr_hypoteka_na_investicni_byt from './fr/hypoteka-na-investicni-byt'
import * as fr_jistota_kauce from './fr/jistota-kauce'
import * as fr_koupe_bytu_na_pronajem from './fr/koupe-bytu-na-pronajem'
import * as fr_kratkodoby_pronajem from './fr/kratkodoby-pronajem'
import * as fr_najemni_smlouva from './fr/najemni-smlouva'
import * as fr_neplatici_najemnik from './fr/neplatici-najemnik'
import * as fr_plisen_v_byte from './fr/plisen-v-byte'
import * as fr_podklady_pro_ucetni from './fr/podklady-pro-ucetni'
import * as fr_podnajem from './fr/podnajem'
import * as fr_pojisteni_pronajimaneho_bytu from './fr/pojisteni-pronajimaneho-bytu'
import * as fr_povinne_revize from './fr/povinne-revize'
import * as fr_predavaci_protokol from './fr/predavaci-protokol'
import * as fr_prehled_v_pronajmech from './fr/prehled-v-pronajmech'
import * as fr_provereni_najemnika from './fr/provereni-najemnika'
import * as fr_rozkaz_k_vyklizeni from './fr/rozkaz-k-vyklizeni'
import * as fr_souhlas_s_podnajmem from './fr/souhlas-s-podnajmem'
import * as fr_spolecny_najem from './fr/spolecny-najem'
import * as fr_trvaly_pobyt_najemnika from './fr/trvaly-pobyt-najemnika'
import * as fr_uzaverka_roku_pronajimatele from './fr/uzaverka-roku-pronajimatele'
import * as fr_vydaje_z_pronajmu from './fr/vydaje-z-pronajmu'
import * as fr_vynos_z_pronajmu from './fr/vynos-z-pronajmu'
import * as fr_vypoved_z_najmu from './fr/vypoved-z-najmu'
import * as fr_vyse_najemneho from './fr/vyse-najemneho'
import * as fr_vyuctovani_sluzeb from './fr/vyuctovani-sluzeb'
import * as fr_zalohy_na_sluzby from './fr/zalohy-na-sluzby'
import * as fr_zavady_a_opravy from './fr/zavady-a-opravy'
import * as fr_zvyseni_najmu from './fr/zvyseni-najmu'
import * as hr_clenove_domacnosti from './hr/clenove-domacnosti'
import * as hr_co_nelze_uctovat_najemnikovi from './hr/co-nelze-uctovat-najemnikovi'
import * as hr_dan_pri_prodeji_bytu from './hr/dan-pri-prodeji-bytu'
import * as hr_dan_z_nemovitych_veci from './hr/dan-z-nemovitych-veci'
import * as hr_dane_z_pronajmu from './hr/dane-z-pronajmu'
import * as hr_dodatek_ke_smlouve from './hr/dodatek-ke-smlouve'
import * as hr_drobne_opravy from './hr/drobne-opravy'
import * as hr_evidencni_list from './hr/evidencni-list'
import * as hr_garance_najemneho from './hr/garance-najemneho'
import * as hr_gdpr_pronajimatel from './hr/gdpr-pronajimatel'
import * as hr_hypoteka_na_investicni_byt from './hr/hypoteka-na-investicni-byt'
import * as hr_jistota_kauce from './hr/jistota-kauce'
import * as hr_koupe_bytu_na_pronajem from './hr/koupe-bytu-na-pronajem'
import * as hr_kratkodoby_pronajem from './hr/kratkodoby-pronajem'
import * as hr_najemni_smlouva from './hr/najemni-smlouva'
import * as hr_neplatici_najemnik from './hr/neplatici-najemnik'
import * as hr_plisen_v_byte from './hr/plisen-v-byte'
import * as hr_podklady_pro_ucetni from './hr/podklady-pro-ucetni'
import * as hr_podnajem from './hr/podnajem'
import * as hr_pojisteni_pronajimaneho_bytu from './hr/pojisteni-pronajimaneho-bytu'
import * as hr_povinne_revize from './hr/povinne-revize'
import * as hr_predavaci_protokol from './hr/predavaci-protokol'
import * as hr_prehled_v_pronajmech from './hr/prehled-v-pronajmech'
import * as hr_provereni_najemnika from './hr/provereni-najemnika'
import * as hr_rozkaz_k_vyklizeni from './hr/rozkaz-k-vyklizeni'
import * as hr_souhlas_s_podnajmem from './hr/souhlas-s-podnajmem'
import * as hr_spolecny_najem from './hr/spolecny-najem'
import * as hr_trvaly_pobyt_najemnika from './hr/trvaly-pobyt-najemnika'
import * as hr_uzaverka_roku_pronajimatele from './hr/uzaverka-roku-pronajimatele'
import * as hr_vydaje_z_pronajmu from './hr/vydaje-z-pronajmu'
import * as hr_vynos_z_pronajmu from './hr/vynos-z-pronajmu'
import * as hr_vypoved_z_najmu from './hr/vypoved-z-najmu'
import * as hr_vyse_najemneho from './hr/vyse-najemneho'
import * as hr_vyuctovani_sluzeb from './hr/vyuctovani-sluzeb'
import * as hr_zalohy_na_sluzby from './hr/zalohy-na-sluzby'
import * as hr_zavady_a_opravy from './hr/zavady-a-opravy'
import * as hr_zvyseni_najmu from './hr/zvyseni-najmu'
import * as it_clenove_domacnosti from './it/clenove-domacnosti'
import * as it_co_nelze_uctovat_najemnikovi from './it/co-nelze-uctovat-najemnikovi'
import * as it_dan_pri_prodeji_bytu from './it/dan-pri-prodeji-bytu'
import * as it_dan_z_nemovitych_veci from './it/dan-z-nemovitych-veci'
import * as it_dane_z_pronajmu from './it/dane-z-pronajmu'
import * as it_dodatek_ke_smlouve from './it/dodatek-ke-smlouve'
import * as it_drobne_opravy from './it/drobne-opravy'
import * as it_evidencni_list from './it/evidencni-list'
import * as it_garance_najemneho from './it/garance-najemneho'
import * as it_gdpr_pronajimatel from './it/gdpr-pronajimatel'
import * as it_hypoteka_na_investicni_byt from './it/hypoteka-na-investicni-byt'
import * as it_jistota_kauce from './it/jistota-kauce'
import * as it_koupe_bytu_na_pronajem from './it/koupe-bytu-na-pronajem'
import * as it_kratkodoby_pronajem from './it/kratkodoby-pronajem'
import * as it_najemni_smlouva from './it/najemni-smlouva'
import * as it_neplatici_najemnik from './it/neplatici-najemnik'
import * as it_plisen_v_byte from './it/plisen-v-byte'
import * as it_podklady_pro_ucetni from './it/podklady-pro-ucetni'
import * as it_podnajem from './it/podnajem'
import * as it_pojisteni_pronajimaneho_bytu from './it/pojisteni-pronajimaneho-bytu'
import * as it_povinne_revize from './it/povinne-revize'
import * as it_predavaci_protokol from './it/predavaci-protokol'
import * as it_prehled_v_pronajmech from './it/prehled-v-pronajmech'
import * as it_provereni_najemnika from './it/provereni-najemnika'
import * as it_rozkaz_k_vyklizeni from './it/rozkaz-k-vyklizeni'
import * as it_souhlas_s_podnajmem from './it/souhlas-s-podnajmem'
import * as it_spolecny_najem from './it/spolecny-najem'
import * as it_trvaly_pobyt_najemnika from './it/trvaly-pobyt-najemnika'
import * as it_uzaverka_roku_pronajimatele from './it/uzaverka-roku-pronajimatele'
import * as it_vydaje_z_pronajmu from './it/vydaje-z-pronajmu'
import * as it_vynos_z_pronajmu from './it/vynos-z-pronajmu'
import * as it_vypoved_z_najmu from './it/vypoved-z-najmu'
import * as it_vyse_najemneho from './it/vyse-najemneho'
import * as it_vyuctovani_sluzeb from './it/vyuctovani-sluzeb'
import * as it_zalohy_na_sluzby from './it/zalohy-na-sluzby'
import * as it_zavady_a_opravy from './it/zavady-a-opravy'
import * as it_zvyseni_najmu from './it/zvyseni-najmu'
import * as pl_clenove_domacnosti from './pl/clenove-domacnosti'
import * as pl_co_nelze_uctovat_najemnikovi from './pl/co-nelze-uctovat-najemnikovi'
import * as pl_dan_pri_prodeji_bytu from './pl/dan-pri-prodeji-bytu'
import * as pl_dan_z_nemovitych_veci from './pl/dan-z-nemovitych-veci'
import * as pl_dane_z_pronajmu from './pl/dane-z-pronajmu'
import * as pl_dodatek_ke_smlouve from './pl/dodatek-ke-smlouve'
import * as pl_drobne_opravy from './pl/drobne-opravy'
import * as pl_evidencni_list from './pl/evidencni-list'
import * as pl_garance_najemneho from './pl/garance-najemneho'
import * as pl_gdpr_pronajimatel from './pl/gdpr-pronajimatel'
import * as pl_hypoteka_na_investicni_byt from './pl/hypoteka-na-investicni-byt'
import * as pl_jistota_kauce from './pl/jistota-kauce'
import * as pl_koupe_bytu_na_pronajem from './pl/koupe-bytu-na-pronajem'
import * as pl_kratkodoby_pronajem from './pl/kratkodoby-pronajem'
import * as pl_najemni_smlouva from './pl/najemni-smlouva'
import * as pl_neplatici_najemnik from './pl/neplatici-najemnik'
import * as pl_plisen_v_byte from './pl/plisen-v-byte'
import * as pl_podklady_pro_ucetni from './pl/podklady-pro-ucetni'
import * as pl_podnajem from './pl/podnajem'
import * as pl_pojisteni_pronajimaneho_bytu from './pl/pojisteni-pronajimaneho-bytu'
import * as pl_povinne_revize from './pl/povinne-revize'
import * as pl_predavaci_protokol from './pl/predavaci-protokol'
import * as pl_prehled_v_pronajmech from './pl/prehled-v-pronajmech'
import * as pl_provereni_najemnika from './pl/provereni-najemnika'
import * as pl_rozkaz_k_vyklizeni from './pl/rozkaz-k-vyklizeni'
import * as pl_souhlas_s_podnajmem from './pl/souhlas-s-podnajmem'
import * as pl_spolecny_najem from './pl/spolecny-najem'
import * as pl_trvaly_pobyt_najemnika from './pl/trvaly-pobyt-najemnika'
import * as pl_uzaverka_roku_pronajimatele from './pl/uzaverka-roku-pronajimatele'
import * as pl_vydaje_z_pronajmu from './pl/vydaje-z-pronajmu'
import * as pl_vynos_z_pronajmu from './pl/vynos-z-pronajmu'
import * as pl_vypoved_z_najmu from './pl/vypoved-z-najmu'
import * as pl_vyse_najemneho from './pl/vyse-najemneho'
import * as pl_vyuctovani_sluzeb from './pl/vyuctovani-sluzeb'
import * as pl_zalohy_na_sluzby from './pl/zalohy-na-sluzby'
import * as pl_zavady_a_opravy from './pl/zavady-a-opravy'
import * as pl_zvyseni_najmu from './pl/zvyseni-najmu'
import * as ru_clenove_domacnosti from './ru/clenove-domacnosti'
import * as ru_co_nelze_uctovat_najemnikovi from './ru/co-nelze-uctovat-najemnikovi'
import * as ru_dan_pri_prodeji_bytu from './ru/dan-pri-prodeji-bytu'
import * as ru_dan_z_nemovitych_veci from './ru/dan-z-nemovitych-veci'
import * as ru_dane_z_pronajmu from './ru/dane-z-pronajmu'
import * as ru_dodatek_ke_smlouve from './ru/dodatek-ke-smlouve'
import * as ru_drobne_opravy from './ru/drobne-opravy'
import * as ru_evidencni_list from './ru/evidencni-list'
import * as ru_garance_najemneho from './ru/garance-najemneho'
import * as ru_gdpr_pronajimatel from './ru/gdpr-pronajimatel'
import * as ru_hypoteka_na_investicni_byt from './ru/hypoteka-na-investicni-byt'
import * as ru_jistota_kauce from './ru/jistota-kauce'
import * as ru_koupe_bytu_na_pronajem from './ru/koupe-bytu-na-pronajem'
import * as ru_kratkodoby_pronajem from './ru/kratkodoby-pronajem'
import * as ru_najemni_smlouva from './ru/najemni-smlouva'
import * as ru_neplatici_najemnik from './ru/neplatici-najemnik'
import * as ru_plisen_v_byte from './ru/plisen-v-byte'
import * as ru_podklady_pro_ucetni from './ru/podklady-pro-ucetni'
import * as ru_podnajem from './ru/podnajem'
import * as ru_pojisteni_pronajimaneho_bytu from './ru/pojisteni-pronajimaneho-bytu'
import * as ru_povinne_revize from './ru/povinne-revize'
import * as ru_predavaci_protokol from './ru/predavaci-protokol'
import * as ru_prehled_v_pronajmech from './ru/prehled-v-pronajmech'
import * as ru_provereni_najemnika from './ru/provereni-najemnika'
import * as ru_rozkaz_k_vyklizeni from './ru/rozkaz-k-vyklizeni'
import * as ru_souhlas_s_podnajmem from './ru/souhlas-s-podnajmem'
import * as ru_spolecny_najem from './ru/spolecny-najem'
import * as ru_trvaly_pobyt_najemnika from './ru/trvaly-pobyt-najemnika'
import * as ru_uzaverka_roku_pronajimatele from './ru/uzaverka-roku-pronajimatele'
import * as ru_vydaje_z_pronajmu from './ru/vydaje-z-pronajmu'
import * as ru_vynos_z_pronajmu from './ru/vynos-z-pronajmu'
import * as ru_vypoved_z_najmu from './ru/vypoved-z-najmu'
import * as ru_vyse_najemneho from './ru/vyse-najemneho'
import * as ru_vyuctovani_sluzeb from './ru/vyuctovani-sluzeb'
import * as ru_zalohy_na_sluzby from './ru/zalohy-na-sluzby'
import * as ru_zavady_a_opravy from './ru/zavady-a-opravy'
import * as ru_zvyseni_najmu from './ru/zvyseni-najmu'
import * as sk_clenove_domacnosti from './sk/clenove-domacnosti'
import * as sk_co_nelze_uctovat_najemnikovi from './sk/co-nelze-uctovat-najemnikovi'
import * as sk_dan_pri_prodeji_bytu from './sk/dan-pri-prodeji-bytu'
import * as sk_dan_z_nemovitych_veci from './sk/dan-z-nemovitych-veci'
import * as sk_dane_z_pronajmu from './sk/dane-z-pronajmu'
import * as sk_dodatek_ke_smlouve from './sk/dodatek-ke-smlouve'
import * as sk_drobne_opravy from './sk/drobne-opravy'
import * as sk_evidencni_list from './sk/evidencni-list'
import * as sk_garance_najemneho from './sk/garance-najemneho'
import * as sk_gdpr_pronajimatel from './sk/gdpr-pronajimatel'
import * as sk_hypoteka_na_investicni_byt from './sk/hypoteka-na-investicni-byt'
import * as sk_jistota_kauce from './sk/jistota-kauce'
import * as sk_koupe_bytu_na_pronajem from './sk/koupe-bytu-na-pronajem'
import * as sk_kratkodoby_pronajem from './sk/kratkodoby-pronajem'
import * as sk_najemni_smlouva from './sk/najemni-smlouva'
import * as sk_neplatici_najemnik from './sk/neplatici-najemnik'
import * as sk_plisen_v_byte from './sk/plisen-v-byte'
import * as sk_podklady_pro_ucetni from './sk/podklady-pro-ucetni'
import * as sk_podnajem from './sk/podnajem'
import * as sk_pojisteni_pronajimaneho_bytu from './sk/pojisteni-pronajimaneho-bytu'
import * as sk_povinne_revize from './sk/povinne-revize'
import * as sk_predavaci_protokol from './sk/predavaci-protokol'
import * as sk_prehled_v_pronajmech from './sk/prehled-v-pronajmech'
import * as sk_provereni_najemnika from './sk/provereni-najemnika'
import * as sk_rozkaz_k_vyklizeni from './sk/rozkaz-k-vyklizeni'
import * as sk_souhlas_s_podnajmem from './sk/souhlas-s-podnajmem'
import * as sk_spolecny_najem from './sk/spolecny-najem'
import * as sk_trvaly_pobyt_najemnika from './sk/trvaly-pobyt-najemnika'
import * as sk_uzaverka_roku_pronajimatele from './sk/uzaverka-roku-pronajimatele'
import * as sk_vydaje_z_pronajmu from './sk/vydaje-z-pronajmu'
import * as sk_vynos_z_pronajmu from './sk/vynos-z-pronajmu'
import * as sk_vypoved_z_najmu from './sk/vypoved-z-najmu'
import * as sk_vyse_najemneho from './sk/vyse-najemneho'
import * as sk_vyuctovani_sluzeb from './sk/vyuctovani-sluzeb'
import * as sk_zalohy_na_sluzby from './sk/zalohy-na-sluzby'
import * as sk_zavady_a_opravy from './sk/zavady-a-opravy'
import * as sk_zvyseni_najmu from './sk/zvyseni-najmu'
import * as uk_clenove_domacnosti from './uk/clenove-domacnosti'
import * as uk_co_nelze_uctovat_najemnikovi from './uk/co-nelze-uctovat-najemnikovi'
import * as uk_dan_pri_prodeji_bytu from './uk/dan-pri-prodeji-bytu'
import * as uk_dan_z_nemovitych_veci from './uk/dan-z-nemovitych-veci'
import * as uk_dane_z_pronajmu from './uk/dane-z-pronajmu'
import * as uk_dodatek_ke_smlouve from './uk/dodatek-ke-smlouve'
import * as uk_drobne_opravy from './uk/drobne-opravy'
import * as uk_evidencni_list from './uk/evidencni-list'
import * as uk_garance_najemneho from './uk/garance-najemneho'
import * as uk_gdpr_pronajimatel from './uk/gdpr-pronajimatel'
import * as uk_hypoteka_na_investicni_byt from './uk/hypoteka-na-investicni-byt'
import * as uk_jistota_kauce from './uk/jistota-kauce'
import * as uk_koupe_bytu_na_pronajem from './uk/koupe-bytu-na-pronajem'
import * as uk_kratkodoby_pronajem from './uk/kratkodoby-pronajem'
import * as uk_najemni_smlouva from './uk/najemni-smlouva'
import * as uk_neplatici_najemnik from './uk/neplatici-najemnik'
import * as uk_plisen_v_byte from './uk/plisen-v-byte'
import * as uk_podklady_pro_ucetni from './uk/podklady-pro-ucetni'
import * as uk_podnajem from './uk/podnajem'
import * as uk_pojisteni_pronajimaneho_bytu from './uk/pojisteni-pronajimaneho-bytu'
import * as uk_povinne_revize from './uk/povinne-revize'
import * as uk_predavaci_protokol from './uk/predavaci-protokol'
import * as uk_prehled_v_pronajmech from './uk/prehled-v-pronajmech'
import * as uk_provereni_najemnika from './uk/provereni-najemnika'
import * as uk_rozkaz_k_vyklizeni from './uk/rozkaz-k-vyklizeni'
import * as uk_souhlas_s_podnajmem from './uk/souhlas-s-podnajmem'
import * as uk_spolecny_najem from './uk/spolecny-najem'
import * as uk_trvaly_pobyt_najemnika from './uk/trvaly-pobyt-najemnika'
import * as uk_uzaverka_roku_pronajimatele from './uk/uzaverka-roku-pronajimatele'
import * as uk_vydaje_z_pronajmu from './uk/vydaje-z-pronajmu'
import * as uk_vynos_z_pronajmu from './uk/vynos-z-pronajmu'
import * as uk_vypoved_z_najmu from './uk/vypoved-z-najmu'
import * as uk_vyse_najemneho from './uk/vyse-najemneho'
import * as uk_vyuctovani_sluzeb from './uk/vyuctovani-sluzeb'
import * as uk_zalohy_na_sluzby from './uk/zalohy-na-sluzby'
import * as uk_zavady_a_opravy from './uk/zavady-a-opravy'
import * as uk_zvyseni_najmu from './uk/zvyseni-najmu'

export const PREKLADY = {
  de: {
    'clenove-domacnosti': de_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': de_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': de_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': de_dan_z_nemovitych_veci,
    'dane-z-pronajmu': de_dane_z_pronajmu,
    'dodatek-ke-smlouve': de_dodatek_ke_smlouve,
    'drobne-opravy': de_drobne_opravy,
    'evidencni-list': de_evidencni_list,
    'garance-najemneho': de_garance_najemneho,
    'gdpr-pronajimatel': de_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': de_hypoteka_na_investicni_byt,
    'jistota-kauce': de_jistota_kauce,
    'koupe-bytu-na-pronajem': de_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': de_kratkodoby_pronajem,
    'najemni-smlouva': de_najemni_smlouva,
    'neplatici-najemnik': de_neplatici_najemnik,
    'plisen-v-byte': de_plisen_v_byte,
    'podklady-pro-ucetni': de_podklady_pro_ucetni,
    'podnajem': de_podnajem,
    'pojisteni-pronajimaneho-bytu': de_pojisteni_pronajimaneho_bytu,
    'povinne-revize': de_povinne_revize,
    'predavaci-protokol': de_predavaci_protokol,
    'prehled-v-pronajmech': de_prehled_v_pronajmech,
    'provereni-najemnika': de_provereni_najemnika,
    'rozkaz-k-vyklizeni': de_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': de_souhlas_s_podnajmem,
    'spolecny-najem': de_spolecny_najem,
    'trvaly-pobyt-najemnika': de_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': de_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': de_vydaje_z_pronajmu,
    'vynos-z-pronajmu': de_vynos_z_pronajmu,
    'vypoved-z-najmu': de_vypoved_z_najmu,
    'vyse-najemneho': de_vyse_najemneho,
    'vyuctovani-sluzeb': de_vyuctovani_sluzeb,
    'zalohy-na-sluzby': de_zalohy_na_sluzby,
    'zavady-a-opravy': de_zavady_a_opravy,
    'zvyseni-najmu': de_zvyseni_najmu,
  },
  en: {
    'clenove-domacnosti': en_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': en_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': en_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': en_dan_z_nemovitych_veci,
    'dane-z-pronajmu': en_dane_z_pronajmu,
    'dodatek-ke-smlouve': en_dodatek_ke_smlouve,
    'drobne-opravy': en_drobne_opravy,
    'evidencni-list': en_evidencni_list,
    'garance-najemneho': en_garance_najemneho,
    'gdpr-pronajimatel': en_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': en_hypoteka_na_investicni_byt,
    'jistota-kauce': en_jistota_kauce,
    'koupe-bytu-na-pronajem': en_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': en_kratkodoby_pronajem,
    'najemni-smlouva': en_najemni_smlouva,
    'neplatici-najemnik': en_neplatici_najemnik,
    'plisen-v-byte': en_plisen_v_byte,
    'podklady-pro-ucetni': en_podklady_pro_ucetni,
    'podnajem': en_podnajem,
    'pojisteni-pronajimaneho-bytu': en_pojisteni_pronajimaneho_bytu,
    'povinne-revize': en_povinne_revize,
    'predavaci-protokol': en_predavaci_protokol,
    'prehled-v-pronajmech': en_prehled_v_pronajmech,
    'provereni-najemnika': en_provereni_najemnika,
    'rozkaz-k-vyklizeni': en_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': en_souhlas_s_podnajmem,
    'spolecny-najem': en_spolecny_najem,
    'trvaly-pobyt-najemnika': en_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': en_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': en_vydaje_z_pronajmu,
    'vynos-z-pronajmu': en_vynos_z_pronajmu,
    'vypoved-z-najmu': en_vypoved_z_najmu,
    'vyse-najemneho': en_vyse_najemneho,
    'vyuctovani-sluzeb': en_vyuctovani_sluzeb,
    'zalohy-na-sluzby': en_zalohy_na_sluzby,
    'zavady-a-opravy': en_zavady_a_opravy,
    'zvyseni-najmu': en_zvyseni_najmu,
  },
  es: {
    'clenove-domacnosti': es_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': es_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': es_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': es_dan_z_nemovitych_veci,
    'dane-z-pronajmu': es_dane_z_pronajmu,
    'dodatek-ke-smlouve': es_dodatek_ke_smlouve,
    'drobne-opravy': es_drobne_opravy,
    'evidencni-list': es_evidencni_list,
    'garance-najemneho': es_garance_najemneho,
    'gdpr-pronajimatel': es_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': es_hypoteka_na_investicni_byt,
    'jistota-kauce': es_jistota_kauce,
    'koupe-bytu-na-pronajem': es_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': es_kratkodoby_pronajem,
    'najemni-smlouva': es_najemni_smlouva,
    'neplatici-najemnik': es_neplatici_najemnik,
    'plisen-v-byte': es_plisen_v_byte,
    'podklady-pro-ucetni': es_podklady_pro_ucetni,
    'podnajem': es_podnajem,
    'pojisteni-pronajimaneho-bytu': es_pojisteni_pronajimaneho_bytu,
    'povinne-revize': es_povinne_revize,
    'predavaci-protokol': es_predavaci_protokol,
    'prehled-v-pronajmech': es_prehled_v_pronajmech,
    'provereni-najemnika': es_provereni_najemnika,
    'rozkaz-k-vyklizeni': es_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': es_souhlas_s_podnajmem,
    'spolecny-najem': es_spolecny_najem,
    'trvaly-pobyt-najemnika': es_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': es_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': es_vydaje_z_pronajmu,
    'vynos-z-pronajmu': es_vynos_z_pronajmu,
    'vypoved-z-najmu': es_vypoved_z_najmu,
    'vyse-najemneho': es_vyse_najemneho,
    'vyuctovani-sluzeb': es_vyuctovani_sluzeb,
    'zalohy-na-sluzby': es_zalohy_na_sluzby,
    'zavady-a-opravy': es_zavady_a_opravy,
    'zvyseni-najmu': es_zvyseni_najmu,
  },
  fr: {
    'clenove-domacnosti': fr_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': fr_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': fr_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': fr_dan_z_nemovitych_veci,
    'dane-z-pronajmu': fr_dane_z_pronajmu,
    'dodatek-ke-smlouve': fr_dodatek_ke_smlouve,
    'drobne-opravy': fr_drobne_opravy,
    'evidencni-list': fr_evidencni_list,
    'garance-najemneho': fr_garance_najemneho,
    'gdpr-pronajimatel': fr_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': fr_hypoteka_na_investicni_byt,
    'jistota-kauce': fr_jistota_kauce,
    'koupe-bytu-na-pronajem': fr_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': fr_kratkodoby_pronajem,
    'najemni-smlouva': fr_najemni_smlouva,
    'neplatici-najemnik': fr_neplatici_najemnik,
    'plisen-v-byte': fr_plisen_v_byte,
    'podklady-pro-ucetni': fr_podklady_pro_ucetni,
    'podnajem': fr_podnajem,
    'pojisteni-pronajimaneho-bytu': fr_pojisteni_pronajimaneho_bytu,
    'povinne-revize': fr_povinne_revize,
    'predavaci-protokol': fr_predavaci_protokol,
    'prehled-v-pronajmech': fr_prehled_v_pronajmech,
    'provereni-najemnika': fr_provereni_najemnika,
    'rozkaz-k-vyklizeni': fr_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': fr_souhlas_s_podnajmem,
    'spolecny-najem': fr_spolecny_najem,
    'trvaly-pobyt-najemnika': fr_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': fr_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': fr_vydaje_z_pronajmu,
    'vynos-z-pronajmu': fr_vynos_z_pronajmu,
    'vypoved-z-najmu': fr_vypoved_z_najmu,
    'vyse-najemneho': fr_vyse_najemneho,
    'vyuctovani-sluzeb': fr_vyuctovani_sluzeb,
    'zalohy-na-sluzby': fr_zalohy_na_sluzby,
    'zavady-a-opravy': fr_zavady_a_opravy,
    'zvyseni-najmu': fr_zvyseni_najmu,
  },
  hr: {
    'clenove-domacnosti': hr_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': hr_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': hr_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': hr_dan_z_nemovitych_veci,
    'dane-z-pronajmu': hr_dane_z_pronajmu,
    'dodatek-ke-smlouve': hr_dodatek_ke_smlouve,
    'drobne-opravy': hr_drobne_opravy,
    'evidencni-list': hr_evidencni_list,
    'garance-najemneho': hr_garance_najemneho,
    'gdpr-pronajimatel': hr_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': hr_hypoteka_na_investicni_byt,
    'jistota-kauce': hr_jistota_kauce,
    'koupe-bytu-na-pronajem': hr_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': hr_kratkodoby_pronajem,
    'najemni-smlouva': hr_najemni_smlouva,
    'neplatici-najemnik': hr_neplatici_najemnik,
    'plisen-v-byte': hr_plisen_v_byte,
    'podklady-pro-ucetni': hr_podklady_pro_ucetni,
    'podnajem': hr_podnajem,
    'pojisteni-pronajimaneho-bytu': hr_pojisteni_pronajimaneho_bytu,
    'povinne-revize': hr_povinne_revize,
    'predavaci-protokol': hr_predavaci_protokol,
    'prehled-v-pronajmech': hr_prehled_v_pronajmech,
    'provereni-najemnika': hr_provereni_najemnika,
    'rozkaz-k-vyklizeni': hr_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': hr_souhlas_s_podnajmem,
    'spolecny-najem': hr_spolecny_najem,
    'trvaly-pobyt-najemnika': hr_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': hr_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': hr_vydaje_z_pronajmu,
    'vynos-z-pronajmu': hr_vynos_z_pronajmu,
    'vypoved-z-najmu': hr_vypoved_z_najmu,
    'vyse-najemneho': hr_vyse_najemneho,
    'vyuctovani-sluzeb': hr_vyuctovani_sluzeb,
    'zalohy-na-sluzby': hr_zalohy_na_sluzby,
    'zavady-a-opravy': hr_zavady_a_opravy,
    'zvyseni-najmu': hr_zvyseni_najmu,
  },
  it: {
    'clenove-domacnosti': it_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': it_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': it_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': it_dan_z_nemovitych_veci,
    'dane-z-pronajmu': it_dane_z_pronajmu,
    'dodatek-ke-smlouve': it_dodatek_ke_smlouve,
    'drobne-opravy': it_drobne_opravy,
    'evidencni-list': it_evidencni_list,
    'garance-najemneho': it_garance_najemneho,
    'gdpr-pronajimatel': it_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': it_hypoteka_na_investicni_byt,
    'jistota-kauce': it_jistota_kauce,
    'koupe-bytu-na-pronajem': it_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': it_kratkodoby_pronajem,
    'najemni-smlouva': it_najemni_smlouva,
    'neplatici-najemnik': it_neplatici_najemnik,
    'plisen-v-byte': it_plisen_v_byte,
    'podklady-pro-ucetni': it_podklady_pro_ucetni,
    'podnajem': it_podnajem,
    'pojisteni-pronajimaneho-bytu': it_pojisteni_pronajimaneho_bytu,
    'povinne-revize': it_povinne_revize,
    'predavaci-protokol': it_predavaci_protokol,
    'prehled-v-pronajmech': it_prehled_v_pronajmech,
    'provereni-najemnika': it_provereni_najemnika,
    'rozkaz-k-vyklizeni': it_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': it_souhlas_s_podnajmem,
    'spolecny-najem': it_spolecny_najem,
    'trvaly-pobyt-najemnika': it_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': it_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': it_vydaje_z_pronajmu,
    'vynos-z-pronajmu': it_vynos_z_pronajmu,
    'vypoved-z-najmu': it_vypoved_z_najmu,
    'vyse-najemneho': it_vyse_najemneho,
    'vyuctovani-sluzeb': it_vyuctovani_sluzeb,
    'zalohy-na-sluzby': it_zalohy_na_sluzby,
    'zavady-a-opravy': it_zavady_a_opravy,
    'zvyseni-najmu': it_zvyseni_najmu,
  },
  pl: {
    'clenove-domacnosti': pl_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': pl_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': pl_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': pl_dan_z_nemovitych_veci,
    'dane-z-pronajmu': pl_dane_z_pronajmu,
    'dodatek-ke-smlouve': pl_dodatek_ke_smlouve,
    'drobne-opravy': pl_drobne_opravy,
    'evidencni-list': pl_evidencni_list,
    'garance-najemneho': pl_garance_najemneho,
    'gdpr-pronajimatel': pl_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': pl_hypoteka_na_investicni_byt,
    'jistota-kauce': pl_jistota_kauce,
    'koupe-bytu-na-pronajem': pl_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': pl_kratkodoby_pronajem,
    'najemni-smlouva': pl_najemni_smlouva,
    'neplatici-najemnik': pl_neplatici_najemnik,
    'plisen-v-byte': pl_plisen_v_byte,
    'podklady-pro-ucetni': pl_podklady_pro_ucetni,
    'podnajem': pl_podnajem,
    'pojisteni-pronajimaneho-bytu': pl_pojisteni_pronajimaneho_bytu,
    'povinne-revize': pl_povinne_revize,
    'predavaci-protokol': pl_predavaci_protokol,
    'prehled-v-pronajmech': pl_prehled_v_pronajmech,
    'provereni-najemnika': pl_provereni_najemnika,
    'rozkaz-k-vyklizeni': pl_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': pl_souhlas_s_podnajmem,
    'spolecny-najem': pl_spolecny_najem,
    'trvaly-pobyt-najemnika': pl_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': pl_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': pl_vydaje_z_pronajmu,
    'vynos-z-pronajmu': pl_vynos_z_pronajmu,
    'vypoved-z-najmu': pl_vypoved_z_najmu,
    'vyse-najemneho': pl_vyse_najemneho,
    'vyuctovani-sluzeb': pl_vyuctovani_sluzeb,
    'zalohy-na-sluzby': pl_zalohy_na_sluzby,
    'zavady-a-opravy': pl_zavady_a_opravy,
    'zvyseni-najmu': pl_zvyseni_najmu,
  },
  ru: {
    'clenove-domacnosti': ru_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': ru_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': ru_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': ru_dan_z_nemovitych_veci,
    'dane-z-pronajmu': ru_dane_z_pronajmu,
    'dodatek-ke-smlouve': ru_dodatek_ke_smlouve,
    'drobne-opravy': ru_drobne_opravy,
    'evidencni-list': ru_evidencni_list,
    'garance-najemneho': ru_garance_najemneho,
    'gdpr-pronajimatel': ru_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': ru_hypoteka_na_investicni_byt,
    'jistota-kauce': ru_jistota_kauce,
    'koupe-bytu-na-pronajem': ru_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': ru_kratkodoby_pronajem,
    'najemni-smlouva': ru_najemni_smlouva,
    'neplatici-najemnik': ru_neplatici_najemnik,
    'plisen-v-byte': ru_plisen_v_byte,
    'podklady-pro-ucetni': ru_podklady_pro_ucetni,
    'podnajem': ru_podnajem,
    'pojisteni-pronajimaneho-bytu': ru_pojisteni_pronajimaneho_bytu,
    'povinne-revize': ru_povinne_revize,
    'predavaci-protokol': ru_predavaci_protokol,
    'prehled-v-pronajmech': ru_prehled_v_pronajmech,
    'provereni-najemnika': ru_provereni_najemnika,
    'rozkaz-k-vyklizeni': ru_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': ru_souhlas_s_podnajmem,
    'spolecny-najem': ru_spolecny_najem,
    'trvaly-pobyt-najemnika': ru_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': ru_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': ru_vydaje_z_pronajmu,
    'vynos-z-pronajmu': ru_vynos_z_pronajmu,
    'vypoved-z-najmu': ru_vypoved_z_najmu,
    'vyse-najemneho': ru_vyse_najemneho,
    'vyuctovani-sluzeb': ru_vyuctovani_sluzeb,
    'zalohy-na-sluzby': ru_zalohy_na_sluzby,
    'zavady-a-opravy': ru_zavady_a_opravy,
    'zvyseni-najmu': ru_zvyseni_najmu,
  },
  sk: {
    'clenove-domacnosti': sk_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': sk_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': sk_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': sk_dan_z_nemovitych_veci,
    'dane-z-pronajmu': sk_dane_z_pronajmu,
    'dodatek-ke-smlouve': sk_dodatek_ke_smlouve,
    'drobne-opravy': sk_drobne_opravy,
    'evidencni-list': sk_evidencni_list,
    'garance-najemneho': sk_garance_najemneho,
    'gdpr-pronajimatel': sk_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': sk_hypoteka_na_investicni_byt,
    'jistota-kauce': sk_jistota_kauce,
    'koupe-bytu-na-pronajem': sk_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': sk_kratkodoby_pronajem,
    'najemni-smlouva': sk_najemni_smlouva,
    'neplatici-najemnik': sk_neplatici_najemnik,
    'plisen-v-byte': sk_plisen_v_byte,
    'podklady-pro-ucetni': sk_podklady_pro_ucetni,
    'podnajem': sk_podnajem,
    'pojisteni-pronajimaneho-bytu': sk_pojisteni_pronajimaneho_bytu,
    'povinne-revize': sk_povinne_revize,
    'predavaci-protokol': sk_predavaci_protokol,
    'prehled-v-pronajmech': sk_prehled_v_pronajmech,
    'provereni-najemnika': sk_provereni_najemnika,
    'rozkaz-k-vyklizeni': sk_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': sk_souhlas_s_podnajmem,
    'spolecny-najem': sk_spolecny_najem,
    'trvaly-pobyt-najemnika': sk_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': sk_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': sk_vydaje_z_pronajmu,
    'vynos-z-pronajmu': sk_vynos_z_pronajmu,
    'vypoved-z-najmu': sk_vypoved_z_najmu,
    'vyse-najemneho': sk_vyse_najemneho,
    'vyuctovani-sluzeb': sk_vyuctovani_sluzeb,
    'zalohy-na-sluzby': sk_zalohy_na_sluzby,
    'zavady-a-opravy': sk_zavady_a_opravy,
    'zvyseni-najmu': sk_zvyseni_najmu,
  },
  uk: {
    'clenove-domacnosti': uk_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': uk_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': uk_dan_pri_prodeji_bytu,
    'dan-z-nemovitych-veci': uk_dan_z_nemovitych_veci,
    'dane-z-pronajmu': uk_dane_z_pronajmu,
    'dodatek-ke-smlouve': uk_dodatek_ke_smlouve,
    'drobne-opravy': uk_drobne_opravy,
    'evidencni-list': uk_evidencni_list,
    'garance-najemneho': uk_garance_najemneho,
    'gdpr-pronajimatel': uk_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': uk_hypoteka_na_investicni_byt,
    'jistota-kauce': uk_jistota_kauce,
    'koupe-bytu-na-pronajem': uk_koupe_bytu_na_pronajem,
    'kratkodoby-pronajem': uk_kratkodoby_pronajem,
    'najemni-smlouva': uk_najemni_smlouva,
    'neplatici-najemnik': uk_neplatici_najemnik,
    'plisen-v-byte': uk_plisen_v_byte,
    'podklady-pro-ucetni': uk_podklady_pro_ucetni,
    'podnajem': uk_podnajem,
    'pojisteni-pronajimaneho-bytu': uk_pojisteni_pronajimaneho_bytu,
    'povinne-revize': uk_povinne_revize,
    'predavaci-protokol': uk_predavaci_protokol,
    'prehled-v-pronajmech': uk_prehled_v_pronajmech,
    'provereni-najemnika': uk_provereni_najemnika,
    'rozkaz-k-vyklizeni': uk_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': uk_souhlas_s_podnajmem,
    'spolecny-najem': uk_spolecny_najem,
    'trvaly-pobyt-najemnika': uk_trvaly_pobyt_najemnika,
    'uzaverka-roku-pronajimatele': uk_uzaverka_roku_pronajimatele,
    'vydaje-z-pronajmu': uk_vydaje_z_pronajmu,
    'vynos-z-pronajmu': uk_vynos_z_pronajmu,
    'vypoved-z-najmu': uk_vypoved_z_najmu,
    'vyse-najemneho': uk_vyse_najemneho,
    'vyuctovani-sluzeb': uk_vyuctovani_sluzeb,
    'zalohy-na-sluzby': uk_zalohy_na_sluzby,
    'zavady-a-opravy': uk_zavady_a_opravy,
    'zvyseni-najmu': uk_zvyseni_najmu,
  },
}
