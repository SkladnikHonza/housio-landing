// GENEROVANY SOUBOR — needitovat rucne. Vytvari scripts/generuj-preklady.mjs.

import * as de_clenove_domacnosti from './de/clenove-domacnosti'
import * as de_dan_pri_prodeji_bytu from './de/dan-pri-prodeji-bytu'
import * as de_dodatek_ke_smlouve from './de/dodatek-ke-smlouve'
import * as de_drobne_opravy from './de/drobne-opravy'
import * as de_evidencni_list from './de/evidencni-list'
import * as de_gdpr_pronajimatel from './de/gdpr-pronajimatel'
import * as de_hypoteka_na_investicni_byt from './de/hypoteka-na-investicni-byt'
import * as de_jistota_kauce from './de/jistota-kauce'
import * as de_kratkodoby_pronajem from './de/kratkodoby-pronajem'
import * as de_neplatici_najemnik from './de/neplatici-najemnik'
import * as de_podnajem from './de/podnajem'
import * as de_povinne_revize from './de/povinne-revize'
import * as de_predavaci_protokol from './de/predavaci-protokol'
import * as de_provereni_najemnika from './de/provereni-najemnika'
import * as de_rozkaz_k_vyklizeni from './de/rozkaz-k-vyklizeni'
import * as de_souhlas_s_podnajmem from './de/souhlas-s-podnajmem'
import * as de_spolecny_najem from './de/spolecny-najem'
import * as de_uzaverka_roku_pronajimatele from './de/uzaverka-roku-pronajimatele'
import * as de_vypoved_z_najmu from './de/vypoved-z-najmu'
import * as de_vyse_najemneho from './de/vyse-najemneho'
import * as de_vyuctovani_sluzeb from './de/vyuctovani-sluzeb'
import * as en_clenove_domacnosti from './en/clenove-domacnosti'
import * as en_co_nelze_uctovat_najemnikovi from './en/co-nelze-uctovat-najemnikovi'
import * as en_dan_pri_prodeji_bytu from './en/dan-pri-prodeji-bytu'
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
import * as en_podnajem from './en/podnajem'
import * as en_povinne_revize from './en/povinne-revize'
import * as en_predavaci_protokol from './en/predavaci-protokol'
import * as en_prehled_v_pronajmech from './en/prehled-v-pronajmech'
import * as en_provereni_najemnika from './en/provereni-najemnika'
import * as en_rozkaz_k_vyklizeni from './en/rozkaz-k-vyklizeni'
import * as en_souhlas_s_podnajmem from './en/souhlas-s-podnajmem'
import * as en_spolecny_najem from './en/spolecny-najem'
import * as en_uzaverka_roku_pronajimatele from './en/uzaverka-roku-pronajimatele'
import * as en_vynos_z_pronajmu from './en/vynos-z-pronajmu'
import * as en_vypoved_z_najmu from './en/vypoved-z-najmu'
import * as en_vyse_najemneho from './en/vyse-najemneho'
import * as en_vyuctovani_sluzeb from './en/vyuctovani-sluzeb'
import * as es_clenove_domacnosti from './es/clenove-domacnosti'
import * as es_co_nelze_uctovat_najemnikovi from './es/co-nelze-uctovat-najemnikovi'
import * as es_dan_pri_prodeji_bytu from './es/dan-pri-prodeji-bytu'
import * as es_dane_z_pronajmu from './es/dane-z-pronajmu'
import * as es_dodatek_ke_smlouve from './es/dodatek-ke-smlouve'
import * as es_drobne_opravy from './es/drobne-opravy'
import * as es_evidencni_list from './es/evidencni-list'
import * as es_gdpr_pronajimatel from './es/gdpr-pronajimatel'
import * as es_hypoteka_na_investicni_byt from './es/hypoteka-na-investicni-byt'
import * as es_jistota_kauce from './es/jistota-kauce'
import * as es_kratkodoby_pronajem from './es/kratkodoby-pronajem'
import * as es_neplatici_najemnik from './es/neplatici-najemnik'
import * as es_podnajem from './es/podnajem'
import * as es_povinne_revize from './es/povinne-revize'
import * as es_predavaci_protokol from './es/predavaci-protokol'
import * as es_provereni_najemnika from './es/provereni-najemnika'
import * as es_rozkaz_k_vyklizeni from './es/rozkaz-k-vyklizeni'
import * as es_souhlas_s_podnajmem from './es/souhlas-s-podnajmem'
import * as es_spolecny_najem from './es/spolecny-najem'
import * as es_uzaverka_roku_pronajimatele from './es/uzaverka-roku-pronajimatele'
import * as es_vynos_z_pronajmu from './es/vynos-z-pronajmu'
import * as es_vypoved_z_najmu from './es/vypoved-z-najmu'
import * as es_vyse_najemneho from './es/vyse-najemneho'
import * as es_vyuctovani_sluzeb from './es/vyuctovani-sluzeb'
import * as fr_clenove_domacnosti from './fr/clenove-domacnosti'
import * as fr_dan_pri_prodeji_bytu from './fr/dan-pri-prodeji-bytu'
import * as fr_dane_z_pronajmu from './fr/dane-z-pronajmu'
import * as fr_dodatek_ke_smlouve from './fr/dodatek-ke-smlouve'
import * as fr_drobne_opravy from './fr/drobne-opravy'
import * as fr_evidencni_list from './fr/evidencni-list'
import * as fr_gdpr_pronajimatel from './fr/gdpr-pronajimatel'
import * as fr_hypoteka_na_investicni_byt from './fr/hypoteka-na-investicni-byt'
import * as fr_jistota_kauce from './fr/jistota-kauce'
import * as fr_kratkodoby_pronajem from './fr/kratkodoby-pronajem'
import * as fr_neplatici_najemnik from './fr/neplatici-najemnik'
import * as fr_podnajem from './fr/podnajem'
import * as fr_povinne_revize from './fr/povinne-revize'
import * as fr_predavaci_protokol from './fr/predavaci-protokol'
import * as fr_provereni_najemnika from './fr/provereni-najemnika'
import * as fr_rozkaz_k_vyklizeni from './fr/rozkaz-k-vyklizeni'
import * as fr_souhlas_s_podnajmem from './fr/souhlas-s-podnajmem'
import * as fr_spolecny_najem from './fr/spolecny-najem'
import * as fr_uzaverka_roku_pronajimatele from './fr/uzaverka-roku-pronajimatele'
import * as fr_vypoved_z_najmu from './fr/vypoved-z-najmu'
import * as fr_vyse_najemneho from './fr/vyse-najemneho'
import * as fr_vyuctovani_sluzeb from './fr/vyuctovani-sluzeb'
import * as hr_clenove_domacnosti from './hr/clenove-domacnosti'
import * as hr_dan_pri_prodeji_bytu from './hr/dan-pri-prodeji-bytu'
import * as hr_dodatek_ke_smlouve from './hr/dodatek-ke-smlouve'
import * as hr_drobne_opravy from './hr/drobne-opravy'
import * as hr_evidencni_list from './hr/evidencni-list'
import * as hr_gdpr_pronajimatel from './hr/gdpr-pronajimatel'
import * as hr_hypoteka_na_investicni_byt from './hr/hypoteka-na-investicni-byt'
import * as hr_jistota_kauce from './hr/jistota-kauce'
import * as hr_kratkodoby_pronajem from './hr/kratkodoby-pronajem'
import * as hr_neplatici_najemnik from './hr/neplatici-najemnik'
import * as hr_podnajem from './hr/podnajem'
import * as hr_povinne_revize from './hr/povinne-revize'
import * as hr_predavaci_protokol from './hr/predavaci-protokol'
import * as hr_provereni_najemnika from './hr/provereni-najemnika'
import * as hr_rozkaz_k_vyklizeni from './hr/rozkaz-k-vyklizeni'
import * as hr_souhlas_s_podnajmem from './hr/souhlas-s-podnajmem'
import * as hr_spolecny_najem from './hr/spolecny-najem'
import * as hr_uzaverka_roku_pronajimatele from './hr/uzaverka-roku-pronajimatele'
import * as hr_vypoved_z_najmu from './hr/vypoved-z-najmu'
import * as hr_vyse_najemneho from './hr/vyse-najemneho'
import * as hr_vyuctovani_sluzeb from './hr/vyuctovani-sluzeb'
import * as it_clenove_domacnosti from './it/clenove-domacnosti'
import * as it_dan_pri_prodeji_bytu from './it/dan-pri-prodeji-bytu'
import * as it_dane_z_pronajmu from './it/dane-z-pronajmu'
import * as it_dodatek_ke_smlouve from './it/dodatek-ke-smlouve'
import * as it_drobne_opravy from './it/drobne-opravy'
import * as it_evidencni_list from './it/evidencni-list'
import * as it_gdpr_pronajimatel from './it/gdpr-pronajimatel'
import * as it_hypoteka_na_investicni_byt from './it/hypoteka-na-investicni-byt'
import * as it_jistota_kauce from './it/jistota-kauce'
import * as it_kratkodoby_pronajem from './it/kratkodoby-pronajem'
import * as it_neplatici_najemnik from './it/neplatici-najemnik'
import * as it_podnajem from './it/podnajem'
import * as it_povinne_revize from './it/povinne-revize'
import * as it_predavaci_protokol from './it/predavaci-protokol'
import * as it_provereni_najemnika from './it/provereni-najemnika'
import * as it_rozkaz_k_vyklizeni from './it/rozkaz-k-vyklizeni'
import * as it_souhlas_s_podnajmem from './it/souhlas-s-podnajmem'
import * as it_spolecny_najem from './it/spolecny-najem'
import * as it_uzaverka_roku_pronajimatele from './it/uzaverka-roku-pronajimatele'
import * as it_vypoved_z_najmu from './it/vypoved-z-najmu'
import * as it_vyse_najemneho from './it/vyse-najemneho'
import * as it_vyuctovani_sluzeb from './it/vyuctovani-sluzeb'
import * as pl_clenove_domacnosti from './pl/clenove-domacnosti'
import * as pl_dan_pri_prodeji_bytu from './pl/dan-pri-prodeji-bytu'
import * as pl_dodatek_ke_smlouve from './pl/dodatek-ke-smlouve'
import * as pl_drobne_opravy from './pl/drobne-opravy'
import * as pl_evidencni_list from './pl/evidencni-list'
import * as pl_gdpr_pronajimatel from './pl/gdpr-pronajimatel'
import * as pl_hypoteka_na_investicni_byt from './pl/hypoteka-na-investicni-byt'
import * as pl_jistota_kauce from './pl/jistota-kauce'
import * as pl_kratkodoby_pronajem from './pl/kratkodoby-pronajem'
import * as pl_neplatici_najemnik from './pl/neplatici-najemnik'
import * as pl_podnajem from './pl/podnajem'
import * as pl_povinne_revize from './pl/povinne-revize'
import * as pl_predavaci_protokol from './pl/predavaci-protokol'
import * as pl_provereni_najemnika from './pl/provereni-najemnika'
import * as pl_rozkaz_k_vyklizeni from './pl/rozkaz-k-vyklizeni'
import * as pl_souhlas_s_podnajmem from './pl/souhlas-s-podnajmem'
import * as pl_spolecny_najem from './pl/spolecny-najem'
import * as pl_uzaverka_roku_pronajimatele from './pl/uzaverka-roku-pronajimatele'
import * as pl_vypoved_z_najmu from './pl/vypoved-z-najmu'
import * as pl_vyse_najemneho from './pl/vyse-najemneho'
import * as pl_vyuctovani_sluzeb from './pl/vyuctovani-sluzeb'
import * as ru_clenove_domacnosti from './ru/clenove-domacnosti'
import * as ru_co_nelze_uctovat_najemnikovi from './ru/co-nelze-uctovat-najemnikovi'
import * as ru_dan_pri_prodeji_bytu from './ru/dan-pri-prodeji-bytu'
import * as ru_dane_z_pronajmu from './ru/dane-z-pronajmu'
import * as ru_dodatek_ke_smlouve from './ru/dodatek-ke-smlouve'
import * as ru_drobne_opravy from './ru/drobne-opravy'
import * as ru_evidencni_list from './ru/evidencni-list'
import * as ru_gdpr_pronajimatel from './ru/gdpr-pronajimatel'
import * as ru_hypoteka_na_investicni_byt from './ru/hypoteka-na-investicni-byt'
import * as ru_jistota_kauce from './ru/jistota-kauce'
import * as ru_kratkodoby_pronajem from './ru/kratkodoby-pronajem'
import * as ru_neplatici_najemnik from './ru/neplatici-najemnik'
import * as ru_podnajem from './ru/podnajem'
import * as ru_povinne_revize from './ru/povinne-revize'
import * as ru_predavaci_protokol from './ru/predavaci-protokol'
import * as ru_provereni_najemnika from './ru/provereni-najemnika'
import * as ru_rozkaz_k_vyklizeni from './ru/rozkaz-k-vyklizeni'
import * as ru_souhlas_s_podnajmem from './ru/souhlas-s-podnajmem'
import * as ru_spolecny_najem from './ru/spolecny-najem'
import * as ru_uzaverka_roku_pronajimatele from './ru/uzaverka-roku-pronajimatele'
import * as ru_vynos_z_pronajmu from './ru/vynos-z-pronajmu'
import * as ru_vypoved_z_najmu from './ru/vypoved-z-najmu'
import * as ru_vyse_najemneho from './ru/vyse-najemneho'
import * as ru_vyuctovani_sluzeb from './ru/vyuctovani-sluzeb'
import * as sk_clenove_domacnosti from './sk/clenove-domacnosti'
import * as sk_dan_pri_prodeji_bytu from './sk/dan-pri-prodeji-bytu'
import * as sk_dane_z_pronajmu from './sk/dane-z-pronajmu'
import * as sk_dodatek_ke_smlouve from './sk/dodatek-ke-smlouve'
import * as sk_drobne_opravy from './sk/drobne-opravy'
import * as sk_evidencni_list from './sk/evidencni-list'
import * as sk_gdpr_pronajimatel from './sk/gdpr-pronajimatel'
import * as sk_hypoteka_na_investicni_byt from './sk/hypoteka-na-investicni-byt'
import * as sk_jistota_kauce from './sk/jistota-kauce'
import * as sk_kratkodoby_pronajem from './sk/kratkodoby-pronajem'
import * as sk_neplatici_najemnik from './sk/neplatici-najemnik'
import * as sk_podnajem from './sk/podnajem'
import * as sk_povinne_revize from './sk/povinne-revize'
import * as sk_predavaci_protokol from './sk/predavaci-protokol'
import * as sk_provereni_najemnika from './sk/provereni-najemnika'
import * as sk_rozkaz_k_vyklizeni from './sk/rozkaz-k-vyklizeni'
import * as sk_souhlas_s_podnajmem from './sk/souhlas-s-podnajmem'
import * as sk_spolecny_najem from './sk/spolecny-najem'
import * as sk_uzaverka_roku_pronajimatele from './sk/uzaverka-roku-pronajimatele'
import * as sk_vypoved_z_najmu from './sk/vypoved-z-najmu'
import * as sk_vyse_najemneho from './sk/vyse-najemneho'
import * as sk_vyuctovani_sluzeb from './sk/vyuctovani-sluzeb'
import * as uk_clenove_domacnosti from './uk/clenove-domacnosti'
import * as uk_dan_pri_prodeji_bytu from './uk/dan-pri-prodeji-bytu'
import * as uk_dane_z_pronajmu from './uk/dane-z-pronajmu'
import * as uk_dodatek_ke_smlouve from './uk/dodatek-ke-smlouve'
import * as uk_drobne_opravy from './uk/drobne-opravy'
import * as uk_evidencni_list from './uk/evidencni-list'
import * as uk_gdpr_pronajimatel from './uk/gdpr-pronajimatel'
import * as uk_hypoteka_na_investicni_byt from './uk/hypoteka-na-investicni-byt'
import * as uk_jistota_kauce from './uk/jistota-kauce'
import * as uk_kratkodoby_pronajem from './uk/kratkodoby-pronajem'
import * as uk_neplatici_najemnik from './uk/neplatici-najemnik'
import * as uk_podnajem from './uk/podnajem'
import * as uk_povinne_revize from './uk/povinne-revize'
import * as uk_predavaci_protokol from './uk/predavaci-protokol'
import * as uk_provereni_najemnika from './uk/provereni-najemnika'
import * as uk_rozkaz_k_vyklizeni from './uk/rozkaz-k-vyklizeni'
import * as uk_souhlas_s_podnajmem from './uk/souhlas-s-podnajmem'
import * as uk_spolecny_najem from './uk/spolecny-najem'
import * as uk_uzaverka_roku_pronajimatele from './uk/uzaverka-roku-pronajimatele'
import * as uk_vypoved_z_najmu from './uk/vypoved-z-najmu'
import * as uk_vyse_najemneho from './uk/vyse-najemneho'
import * as uk_vyuctovani_sluzeb from './uk/vyuctovani-sluzeb'

export const PREKLADY = {
  de: {
    'clenove-domacnosti': de_clenove_domacnosti,
    'dan-pri-prodeji-bytu': de_dan_pri_prodeji_bytu,
    'dodatek-ke-smlouve': de_dodatek_ke_smlouve,
    'drobne-opravy': de_drobne_opravy,
    'evidencni-list': de_evidencni_list,
    'gdpr-pronajimatel': de_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': de_hypoteka_na_investicni_byt,
    'jistota-kauce': de_jistota_kauce,
    'kratkodoby-pronajem': de_kratkodoby_pronajem,
    'neplatici-najemnik': de_neplatici_najemnik,
    'podnajem': de_podnajem,
    'povinne-revize': de_povinne_revize,
    'predavaci-protokol': de_predavaci_protokol,
    'provereni-najemnika': de_provereni_najemnika,
    'rozkaz-k-vyklizeni': de_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': de_souhlas_s_podnajmem,
    'spolecny-najem': de_spolecny_najem,
    'uzaverka-roku-pronajimatele': de_uzaverka_roku_pronajimatele,
    'vypoved-z-najmu': de_vypoved_z_najmu,
    'vyse-najemneho': de_vyse_najemneho,
    'vyuctovani-sluzeb': de_vyuctovani_sluzeb,
  },
  en: {
    'clenove-domacnosti': en_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': en_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': en_dan_pri_prodeji_bytu,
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
    'podnajem': en_podnajem,
    'povinne-revize': en_povinne_revize,
    'predavaci-protokol': en_predavaci_protokol,
    'prehled-v-pronajmech': en_prehled_v_pronajmech,
    'provereni-najemnika': en_provereni_najemnika,
    'rozkaz-k-vyklizeni': en_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': en_souhlas_s_podnajmem,
    'spolecny-najem': en_spolecny_najem,
    'uzaverka-roku-pronajimatele': en_uzaverka_roku_pronajimatele,
    'vynos-z-pronajmu': en_vynos_z_pronajmu,
    'vypoved-z-najmu': en_vypoved_z_najmu,
    'vyse-najemneho': en_vyse_najemneho,
    'vyuctovani-sluzeb': en_vyuctovani_sluzeb,
  },
  es: {
    'clenove-domacnosti': es_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': es_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': es_dan_pri_prodeji_bytu,
    'dane-z-pronajmu': es_dane_z_pronajmu,
    'dodatek-ke-smlouve': es_dodatek_ke_smlouve,
    'drobne-opravy': es_drobne_opravy,
    'evidencni-list': es_evidencni_list,
    'gdpr-pronajimatel': es_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': es_hypoteka_na_investicni_byt,
    'jistota-kauce': es_jistota_kauce,
    'kratkodoby-pronajem': es_kratkodoby_pronajem,
    'neplatici-najemnik': es_neplatici_najemnik,
    'podnajem': es_podnajem,
    'povinne-revize': es_povinne_revize,
    'predavaci-protokol': es_predavaci_protokol,
    'provereni-najemnika': es_provereni_najemnika,
    'rozkaz-k-vyklizeni': es_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': es_souhlas_s_podnajmem,
    'spolecny-najem': es_spolecny_najem,
    'uzaverka-roku-pronajimatele': es_uzaverka_roku_pronajimatele,
    'vynos-z-pronajmu': es_vynos_z_pronajmu,
    'vypoved-z-najmu': es_vypoved_z_najmu,
    'vyse-najemneho': es_vyse_najemneho,
    'vyuctovani-sluzeb': es_vyuctovani_sluzeb,
  },
  fr: {
    'clenove-domacnosti': fr_clenove_domacnosti,
    'dan-pri-prodeji-bytu': fr_dan_pri_prodeji_bytu,
    'dane-z-pronajmu': fr_dane_z_pronajmu,
    'dodatek-ke-smlouve': fr_dodatek_ke_smlouve,
    'drobne-opravy': fr_drobne_opravy,
    'evidencni-list': fr_evidencni_list,
    'gdpr-pronajimatel': fr_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': fr_hypoteka_na_investicni_byt,
    'jistota-kauce': fr_jistota_kauce,
    'kratkodoby-pronajem': fr_kratkodoby_pronajem,
    'neplatici-najemnik': fr_neplatici_najemnik,
    'podnajem': fr_podnajem,
    'povinne-revize': fr_povinne_revize,
    'predavaci-protokol': fr_predavaci_protokol,
    'provereni-najemnika': fr_provereni_najemnika,
    'rozkaz-k-vyklizeni': fr_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': fr_souhlas_s_podnajmem,
    'spolecny-najem': fr_spolecny_najem,
    'uzaverka-roku-pronajimatele': fr_uzaverka_roku_pronajimatele,
    'vypoved-z-najmu': fr_vypoved_z_najmu,
    'vyse-najemneho': fr_vyse_najemneho,
    'vyuctovani-sluzeb': fr_vyuctovani_sluzeb,
  },
  hr: {
    'clenove-domacnosti': hr_clenove_domacnosti,
    'dan-pri-prodeji-bytu': hr_dan_pri_prodeji_bytu,
    'dodatek-ke-smlouve': hr_dodatek_ke_smlouve,
    'drobne-opravy': hr_drobne_opravy,
    'evidencni-list': hr_evidencni_list,
    'gdpr-pronajimatel': hr_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': hr_hypoteka_na_investicni_byt,
    'jistota-kauce': hr_jistota_kauce,
    'kratkodoby-pronajem': hr_kratkodoby_pronajem,
    'neplatici-najemnik': hr_neplatici_najemnik,
    'podnajem': hr_podnajem,
    'povinne-revize': hr_povinne_revize,
    'predavaci-protokol': hr_predavaci_protokol,
    'provereni-najemnika': hr_provereni_najemnika,
    'rozkaz-k-vyklizeni': hr_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': hr_souhlas_s_podnajmem,
    'spolecny-najem': hr_spolecny_najem,
    'uzaverka-roku-pronajimatele': hr_uzaverka_roku_pronajimatele,
    'vypoved-z-najmu': hr_vypoved_z_najmu,
    'vyse-najemneho': hr_vyse_najemneho,
    'vyuctovani-sluzeb': hr_vyuctovani_sluzeb,
  },
  it: {
    'clenove-domacnosti': it_clenove_domacnosti,
    'dan-pri-prodeji-bytu': it_dan_pri_prodeji_bytu,
    'dane-z-pronajmu': it_dane_z_pronajmu,
    'dodatek-ke-smlouve': it_dodatek_ke_smlouve,
    'drobne-opravy': it_drobne_opravy,
    'evidencni-list': it_evidencni_list,
    'gdpr-pronajimatel': it_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': it_hypoteka_na_investicni_byt,
    'jistota-kauce': it_jistota_kauce,
    'kratkodoby-pronajem': it_kratkodoby_pronajem,
    'neplatici-najemnik': it_neplatici_najemnik,
    'podnajem': it_podnajem,
    'povinne-revize': it_povinne_revize,
    'predavaci-protokol': it_predavaci_protokol,
    'provereni-najemnika': it_provereni_najemnika,
    'rozkaz-k-vyklizeni': it_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': it_souhlas_s_podnajmem,
    'spolecny-najem': it_spolecny_najem,
    'uzaverka-roku-pronajimatele': it_uzaverka_roku_pronajimatele,
    'vypoved-z-najmu': it_vypoved_z_najmu,
    'vyse-najemneho': it_vyse_najemneho,
    'vyuctovani-sluzeb': it_vyuctovani_sluzeb,
  },
  pl: {
    'clenove-domacnosti': pl_clenove_domacnosti,
    'dan-pri-prodeji-bytu': pl_dan_pri_prodeji_bytu,
    'dodatek-ke-smlouve': pl_dodatek_ke_smlouve,
    'drobne-opravy': pl_drobne_opravy,
    'evidencni-list': pl_evidencni_list,
    'gdpr-pronajimatel': pl_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': pl_hypoteka_na_investicni_byt,
    'jistota-kauce': pl_jistota_kauce,
    'kratkodoby-pronajem': pl_kratkodoby_pronajem,
    'neplatici-najemnik': pl_neplatici_najemnik,
    'podnajem': pl_podnajem,
    'povinne-revize': pl_povinne_revize,
    'predavaci-protokol': pl_predavaci_protokol,
    'provereni-najemnika': pl_provereni_najemnika,
    'rozkaz-k-vyklizeni': pl_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': pl_souhlas_s_podnajmem,
    'spolecny-najem': pl_spolecny_najem,
    'uzaverka-roku-pronajimatele': pl_uzaverka_roku_pronajimatele,
    'vypoved-z-najmu': pl_vypoved_z_najmu,
    'vyse-najemneho': pl_vyse_najemneho,
    'vyuctovani-sluzeb': pl_vyuctovani_sluzeb,
  },
  ru: {
    'clenove-domacnosti': ru_clenove_domacnosti,
    'co-nelze-uctovat-najemnikovi': ru_co_nelze_uctovat_najemnikovi,
    'dan-pri-prodeji-bytu': ru_dan_pri_prodeji_bytu,
    'dane-z-pronajmu': ru_dane_z_pronajmu,
    'dodatek-ke-smlouve': ru_dodatek_ke_smlouve,
    'drobne-opravy': ru_drobne_opravy,
    'evidencni-list': ru_evidencni_list,
    'gdpr-pronajimatel': ru_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': ru_hypoteka_na_investicni_byt,
    'jistota-kauce': ru_jistota_kauce,
    'kratkodoby-pronajem': ru_kratkodoby_pronajem,
    'neplatici-najemnik': ru_neplatici_najemnik,
    'podnajem': ru_podnajem,
    'povinne-revize': ru_povinne_revize,
    'predavaci-protokol': ru_predavaci_protokol,
    'provereni-najemnika': ru_provereni_najemnika,
    'rozkaz-k-vyklizeni': ru_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': ru_souhlas_s_podnajmem,
    'spolecny-najem': ru_spolecny_najem,
    'uzaverka-roku-pronajimatele': ru_uzaverka_roku_pronajimatele,
    'vynos-z-pronajmu': ru_vynos_z_pronajmu,
    'vypoved-z-najmu': ru_vypoved_z_najmu,
    'vyse-najemneho': ru_vyse_najemneho,
    'vyuctovani-sluzeb': ru_vyuctovani_sluzeb,
  },
  sk: {
    'clenove-domacnosti': sk_clenove_domacnosti,
    'dan-pri-prodeji-bytu': sk_dan_pri_prodeji_bytu,
    'dane-z-pronajmu': sk_dane_z_pronajmu,
    'dodatek-ke-smlouve': sk_dodatek_ke_smlouve,
    'drobne-opravy': sk_drobne_opravy,
    'evidencni-list': sk_evidencni_list,
    'gdpr-pronajimatel': sk_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': sk_hypoteka_na_investicni_byt,
    'jistota-kauce': sk_jistota_kauce,
    'kratkodoby-pronajem': sk_kratkodoby_pronajem,
    'neplatici-najemnik': sk_neplatici_najemnik,
    'podnajem': sk_podnajem,
    'povinne-revize': sk_povinne_revize,
    'predavaci-protokol': sk_predavaci_protokol,
    'provereni-najemnika': sk_provereni_najemnika,
    'rozkaz-k-vyklizeni': sk_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': sk_souhlas_s_podnajmem,
    'spolecny-najem': sk_spolecny_najem,
    'uzaverka-roku-pronajimatele': sk_uzaverka_roku_pronajimatele,
    'vypoved-z-najmu': sk_vypoved_z_najmu,
    'vyse-najemneho': sk_vyse_najemneho,
    'vyuctovani-sluzeb': sk_vyuctovani_sluzeb,
  },
  uk: {
    'clenove-domacnosti': uk_clenove_domacnosti,
    'dan-pri-prodeji-bytu': uk_dan_pri_prodeji_bytu,
    'dane-z-pronajmu': uk_dane_z_pronajmu,
    'dodatek-ke-smlouve': uk_dodatek_ke_smlouve,
    'drobne-opravy': uk_drobne_opravy,
    'evidencni-list': uk_evidencni_list,
    'gdpr-pronajimatel': uk_gdpr_pronajimatel,
    'hypoteka-na-investicni-byt': uk_hypoteka_na_investicni_byt,
    'jistota-kauce': uk_jistota_kauce,
    'kratkodoby-pronajem': uk_kratkodoby_pronajem,
    'neplatici-najemnik': uk_neplatici_najemnik,
    'podnajem': uk_podnajem,
    'povinne-revize': uk_povinne_revize,
    'predavaci-protokol': uk_predavaci_protokol,
    'provereni-najemnika': uk_provereni_najemnika,
    'rozkaz-k-vyklizeni': uk_rozkaz_k_vyklizeni,
    'souhlas-s-podnajmem': uk_souhlas_s_podnajmem,
    'spolecny-najem': uk_spolecny_najem,
    'uzaverka-roku-pronajimatele': uk_uzaverka_roku_pronajimatele,
    'vypoved-z-najmu': uk_vypoved_z_najmu,
    'vyse-najemneho': uk_vyse_najemneho,
    'vyuctovani-sluzeb': uk_vyuctovani_sluzeb,
  },
}
