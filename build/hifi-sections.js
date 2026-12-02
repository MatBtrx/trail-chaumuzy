function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* hifi-sections.jsx - page sections for Trail de Chaumuzy 2027 */

/* ---------- data ---------- */
/* Jauge de dossards + early bird masqués tant que la billetterie n'est pas ouverte.
   Passer à true dès que les chiffres d'inscrits Miles Republic sont renseignés dans dossards.json. */
const SHOW_GAUGE = false;
/* CTA de téléchargement des tracés GPX masqué pour le moment. Repasser à true pour réafficher. */
const SHOW_GPX = false;
/* Pack entreprise (B2B) masqué pour le moment. Repasser à true pour réafficher. */
const SHOW_B2B = false;
const COMMUNES = [{
  nm: "Chaumuzy",
  meta: "",
  url: "https://www.chaumuzy.fr/"
}, {
  nm: "Belval‑sous‑Châtillon",
  meta: ""
}, {
  nm: "La Neuville‑aux‑Larris",
  meta: "",
  logo: "assets/logo-la-neuville.png"
}, {
  nm: "Champlat‑et‑Boujacourt",
  meta: ""
}];

/* Billetterie officielle Miles Republic. Chaque bouton porte un lien suivi (utm_content = emplacement) + data-reg pour tracking.js. */
const REG_URL = "https://fr.milesrepublic.com/event/trail-de-chaumuzy-18058";
const reg = (where, km) => ({
  href: REG_URL + "?utm_source=traildechaumuzy.fr&utm_medium=site&utm_campaign=inscriptions-2027&utm_content=" + where,
  target: "_blank",
  rel: "noopener",
  "data-reg": "1",
  "data-cta": where,
  ...(km ? {
    "data-km": String(km)
  } : {})
});
const PARCOURS = {
  23: {
    km: 23,
    role: "Trail Expérience",
    tone: "accent",
    desc: "Un tracé plus exigeant pour les traileurs confirmés souhaitant profiter pleinement des reliefs, des panoramas et des chemins emblématiques de la Montagne de Reims. Plus de distance, plus de dénivelé, plus d'immersion.",
    dplus: 407,
    altMin: 123,
    altMax: 263,
    dist: 23,
    coureurs: 200,
    depart: "09h30",
    barriere: "3h30",
    elev: [135, 158, 171, 170, 163, 153, 140, 131, 131, 139, 153, 172, 192, 212, 229, 244, 253, 258, 258, 259, 260, 260, 253, 236, 223, 232, 247, 251, 249, 242, 233, 219, 202, 185, 176, 190, 215, 231, 237, 239, 239, 241, 243, 243, 244, 242, 234, 226, 219, 206, 185, 168, 172, 196, 213, 216, 220, 224, 223, 217, 206, 198, 183, 159, 135].map((y, i, a) => ({
      x: i / (a.length - 1),
      y
    }))
  },
  15: {
    km: 15,
    role: "Trail Découverte",
    tone: "gold",
    desc: "Un parcours accessible et dynamique permettant de découvrir l'univers du trail dans un environnement exceptionnel. Idéal pour les coureurs sur route souhaitant franchir le pas vers le trail ou pour les pratiquants à la recherche d'une expérience nature conviviale.",
    dplus: 273,
    altMin: 123,
    altMax: 253,
    dist: 15,
    coureurs: 300,
    depart: "10h30",
    barriere: "2h30",
    elev: [135, 149, 165, 174, 172, 168, 164, 158, 149, 139, 131, 128, 130, 136, 143, 153, 165, 178, 191, 205, 219, 233, 243, 249, 251, 252, 250, 244, 239, 240, 243, 243, 242, 242, 244, 247, 241, 232, 226, 224, 221, 211, 198, 185, 170, 160, 168, 188, 207, 214, 210, 216, 222, 223, 224, 224, 222, 214, 205, 202, 198, 185, 166, 149, 135].map((y, i, a) => ({
      x: i / (a.length - 1),
      y
    }))
  }
};
const PROG = [{
  d: "Dimanche 4 avril",
  t: "07h-09h",
  w: "Retrait des dossards - Trail 23 km",
  tag: "Foyer Rural - 33 rue du Capitaine Chesnais, 51170 Chaumuzy",
  gps: "https://maps.app.goo.gl/iQEZokPHo54NmzSU9",
  key: false
}, {
  d: "Dimanche 4 avril",
  t: "07h-10h",
  w: "Retrait des dossards - Trail 15 km",
  tag: "Foyer Rural - 33 rue du Capitaine Chesnais, 51170 Chaumuzy",
  gps: "https://maps.app.goo.gl/iQEZokPHo54NmzSU9",
  key: false
}, {
  d: "Dimanche 4 avril",
  t: "09h30",
  w: "Départ Trail 23 km",
  tag: "Foyer Rural - 33 rue du Capitaine Chesnais, 51170 Chaumuzy",
  gps: "https://maps.app.goo.gl/iQEZokPHo54NmzSU9",
  key: true
}, {
  d: "Dimanche 4 avril",
  t: "10h30",
  w: "Départ Trail 15 km",
  tag: "Foyer Rural - 33 rue du Capitaine Chesnais, 51170 Chaumuzy",
  gps: "https://maps.app.goo.gl/iQEZokPHo54NmzSU9",
  key: true
}, {
  d: "Dimanche 4 avril",
  t: "11h15-13h00",
  w: "Arrivées et remise des prix",
  tag: "Foyer Rural - 33 rue du Capitaine Chesnais, 51170 Chaumuzy",
  gps: "https://maps.app.goo.gl/iQEZokPHo54NmzSU9",
  key: false
}];
const NAV = [{
  id: "territoire",
  l: "Territoire"
}, {
  id: "parcours",
  l: "Parcours"
}, {
  id: "programme",
  l: "Programme"
}, {
  id: "inscriptions",
  l: "Inscriptions"
}, /* entrée « Bénévoles » masquée : { id: "benevoles", l: "Bénévoles" }, */ {
  id: "faq",
  l: "FAQ"
}];

/* ---------- réseaux sociaux de Marne Outdoor Expériences ----------
   Un réseau sans adresse (url: "") n'est pas affiché : renseigner l'adresse Strava quand le club existe. */
const SOCIALS = [{
  k: "facebook",
  l: "Facebook",
  url: "https://www.facebook.com/marne.outdoor.experiences/"
}, {
  k: "instagram",
  l: "Instagram",
  url: "https://www.instagram.com/marne.outdoor.experiences/"
}, {
  k: "strava",
  l: "Strava",
  url: ""
}];
function SocialLinks({
  cls
}) {
  const list = SOCIALS.filter(x => x.url);
  if (!list.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "social-row" + (cls ? " " + cls : "")
  }, list.map(x => /*#__PURE__*/React.createElement("a", {
    key: x.k,
    className: "social-btn",
    href: x.url,
    target: "_blank",
    rel: "noopener",
    "aria-label": "Marne Outdoor Exp\xE9riences sur " + x.l,
    title: x.l,
    "data-cta": "reseau-" + x.k
  }, /*#__PURE__*/React.createElement(Icon, {
    n: x.k === "facebook" ? "facebookLine" : x.k,
    s: 18
  }))));
}

/* ---------- nav ---------- */
function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollTopOf() > 60);
    on();
    window.addEventListener("scroll", on, {
      passive: true,
      capture: true
    });
    document.addEventListener("scroll", on, {
      passive: true,
      capture: true
    });
    return () => {
      window.removeEventListener("scroll", on, {
        capture: true
      });
      document.removeEventListener("scroll", on, {
        capture: true
      });
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = e => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) document.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const close = () => setOpen(false);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    className: "nav" + (solid ? " solid" : "")
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    "aria-label": "Accueil"
  }, /*#__PURE__*/React.createElement(Logo, {
    h: solid ? 30 : 36,
    cls: "logo"
  })), /*#__PURE__*/React.createElement("div", {
    className: "nav-links"
  }, NAV.map(n => /*#__PURE__*/React.createElement("a", {
    key: n.id,
    href: "#" + n.id
  }, n.l))), /*#__PURE__*/React.createElement("div", {
    className: "nav-cta"
  }, /*#__PURE__*/React.createElement(SocialLinks, {
    cls: "nav-social"
  }), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gold nav-partner",
    href: "#partenaires"
  }, "Partenaire"), /*#__PURE__*/React.createElement("a", _extends({
    className: "btn btn-primary"
  }, reg("nav")), "S'inscrire"), /*#__PURE__*/React.createElement("button", {
    className: "nav-burger",
    onClick: () => setOpen(true),
    "aria-label": "Ouvrir le menu",
    "aria-expanded": open,
    "aria-controls": "mobile-menu"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "menu"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "menu-scrim" + (open ? " open" : ""),
    onClick: close
  }), /*#__PURE__*/React.createElement("div", {
    id: "mobile-menu",
    className: "mobile-menu" + (open ? " open" : "")
  }, /*#__PURE__*/React.createElement("button", {
    className: "nav-burger",
    style: {
      position: "absolute",
      top: 24,
      right: 24
    },
    onClick: close,
    "aria-label": "Fermer"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "x"
  })), NAV.map(n => /*#__PURE__*/React.createElement("a", {
    key: n.id,
    href: "#" + n.id,
    onClick: close
  }, n.l)), /*#__PURE__*/React.createElement("a", {
    href: "#partenaires",
    onClick: close
  }, "Partenaires"), /*#__PURE__*/React.createElement(SocialLinks, {
    cls: "menu-social"
  }), /*#__PURE__*/React.createElement("a", _extends({
    className: "btn btn-primary mobile-menu-cta"
  }, reg("menu-mobile"), {
    onClick: close
  }), "Je m'inscris")));
}

/* ---------- hero ---------- */
function Hero() {
  return /*#__PURE__*/React.createElement("header", {
    className: "hero dark",
    id: "top"
  }, /*#__PURE__*/React.createElement(Contour, null), /*#__PURE__*/React.createElement("div", {
    className: "hero-veil"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-inner"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Logo, {
    h: 86,
    cls: "hero-logo"
  })), /*#__PURE__*/React.createElement(Reveal, {
    className: "hero-date",
    d: 1
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: "nowrap"
    }
  }, "DIMANCHE 4 AVRIL 2027"), " - ", /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: "nowrap"
    }
  }, "INSCRIPTIONS OUVERTES")), /*#__PURE__*/React.createElement(Reveal, {
    tag: "h1",
    className: "display hero-title",
    d: 1
  }, "Trail de", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "l2"
  }, "Chaumuzy")), /*#__PURE__*/React.createElement(Reveal, {
    tag: "p",
    className: "hero-sub",
    d: 2
  }, "Le dimanche 4 avril 2027, vivez une exp\xE9rience trail unique au c\u0153ur du vignoble champenois. Entre for\xEAts, coteaux viticoles et villages de caract\xE8re, le Trail de Chaumuzy vous invite \xE0 d\xE9couvrir la Montagne de Reims autrement."), /*#__PURE__*/React.createElement(Reveal, {
    tag: "p",
    className: "hero-tag",
    d: 2
  }, "Deux parcours. Quatre villages. Une seule exp\xE9rience."), /*#__PURE__*/React.createElement(Reveal, {
    d: 2
  }, /*#__PURE__*/React.createElement(Countdown, null)), /*#__PURE__*/React.createElement(Reveal, {
    className: "hero-cta",
    d: 3
  }, /*#__PURE__*/React.createElement("a", _extends({
    className: "btn btn-primary"
  }, reg("hero")), "Je m'inscris"), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gold",
    href: "#parcours"
  }, "D\xE9couvrir les parcours")), /*#__PURE__*/React.createElement(Reveal, {
    className: "stat-strip",
    d: 4
  }, /*#__PURE__*/React.createElement("div", {
    className: "st"
  }, /*#__PURE__*/React.createElement("b", null, "500"), /*#__PURE__*/React.createElement("span", null, "Participant(e)s")), /*#__PURE__*/React.createElement("div", {
    className: "st"
  }, /*#__PURE__*/React.createElement("b", null, "2"), /*#__PURE__*/React.createElement("span", null, "Parcours")), /*#__PURE__*/React.createElement("div", {
    className: "st"
  }, /*#__PURE__*/React.createElement("b", null, "4"), /*#__PURE__*/React.createElement("span", null, "Communes")), /*#__PURE__*/React.createElement("div", {
    className: "st"
  }, /*#__PURE__*/React.createElement("b", null, "680"), /*#__PURE__*/React.createElement("span", null, "D+ cumul\xE9 (m)")))), /*#__PURE__*/React.createElement("a", {
    className: "hero-scroll",
    href: "#territoire"
  }, "Explorer", /*#__PURE__*/React.createElement(Icon, {
    n: "chevronDown",
    s: 20
  })));
}

/* ---------- territoire ---------- */
function Territoire() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section",
    id: "territoire"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "terr-grid"
  }, /*#__PURE__*/React.createElement(Reveal, {
    className: "terr-text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, /*#__PURE__*/React.createElement("span", null, "Nouvelle \xE9preuve \u2014 1", /*#__PURE__*/React.createElement("sup", null, "re"), " \xE9dition")), /*#__PURE__*/React.createElement("h2", {
    className: "display",
    style: {
      fontSize: "clamp(38px,5.5vw,62px)",
      color: "var(--ink)",
      marginTop: 14
    }
  }, "Une nouvelle course", /*#__PURE__*/React.createElement("br", null), "en Champagne"), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      marginTop: 18
    }
  }, "Le 4 avril 2027, la Montagne de Reims accueille sa nouvelle \xE9preuve nature. Pour cette premi\xE8re \xE9dition, le Trail de Chaumuzy traverse quatre communes du vignoble : Chaumuzy, village\u2011d\xE9part au pied des coteaux, Belval\u2011sous\u2011Ch\xE2tillon et ses vignes, La Neuville\u2011aux\u2011Larris en lisi\xE8re de for\xEAt, et Champlat\u2011et\u2011Boujacourt, entre champs et vignes."), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      marginTop: 14
    }
  }, "Une course chronom\xE9tr\xE9e avec classement, au c\u0153ur du Parc naturel r\xE9gional de la Montagne de Reims, \xE0 moins de 30 minutes de Reims et d'\xC9pernay."), /*#__PURE__*/React.createElement("div", {
    className: "commune-list"
  }, COMMUNES.map((c, i) => /*#__PURE__*/React.createElement("div", {
    className: "commune",
    key: c.nm
  }, /*#__PURE__*/React.createElement("span", {
    className: "idx"
  }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
    className: "nm"
  }, c.url ? /*#__PURE__*/React.createElement("a", {
    href: c.url,
    target: "_blank",
    rel: "noopener"
  }, c.nm) : c.nm), /*#__PURE__*/React.createElement("span", {
    className: "meta"
  }, c.meta))))), /*#__PURE__*/React.createElement(Reveal, {
    className: "terr-photo",
    d: 1
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/photo-vignes.webp",
    alt: "Vignes de Champagne au-dessus de Chaumuzy",
    width: "1200",
    height: "533",
    loading: "lazy",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tag"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "pin",
    s: 15
  }), " Chaumuzy, Montagne de Reims")))));
}

/* ---------- œnotourisme ---------- */
const OENO = [{
  ic: "flute",
  t: "Terroir de pinot",
  b: "Pinot noir et meunier règnent sur la Montagne de Reims. Autour du parcours, une dizaine de grands crus et des villages vignerons de caractère composent l'un des plus beaux paysages viticoles de Champagne."
}, {
  ic: "leaf",
  t: "Vignes et forêt",
  b: "Le tracé alterne rangs de vigne, plateau agricole et lisières boisées. Le massif forestier de la Montagne de Reims, plus de 20 000 hectares, couronne les coteaux et offre aux coureurs l'ombre et un dénivelé franc."
}, {
  ic: "route",
  t: "Un territoire à explorer",
  b: "La Montagne de Reims se parcourt aussi à pied et à vélo : sentiers balisés, tour du massif par le GR 141 et curiosités comme les Faux de Verzy, au cœur du Parc naturel régional, à moins de 30 minutes de Reims comme d'Épernay."
}];
function Oeno() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section cream-2",
    id: "oenotourisme"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(Reveal, {
    className: "oeno-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "\u0152notourisme et nature"), /*#__PURE__*/React.createElement("h2", {
    className: "display",
    style: {
      fontSize: "clamp(38px,5.5vw,62px)",
      color: "var(--ink)",
      marginTop: 14
    }
  }, "Courez le matin,", /*#__PURE__*/React.createElement("br", null), "savourez l'apr\xE8s-midi"), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      marginTop: 18
    }
  }, "Au-del\xE0 de la course, la Montagne de Reims est un terrain de jeu grandeur nature. Prolongez l'exp\xE9rience sur un vignoble de Champagne inscrit au patrimoine mondial de l'UNESCO, \xE0 moins de 30 minutes de Reims comme d'\xC9pernay.")), /*#__PURE__*/React.createElement("div", {
    className: "oeno-grid"
  }, OENO.map((o, i) => /*#__PURE__*/React.createElement(Reveal, {
    className: "oeno-card",
    d: i + 1,
    key: o.t
  }, /*#__PURE__*/React.createElement("div", {
    className: "oeno-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: o.ic,
    s: 24
  })), /*#__PURE__*/React.createElement("h3", {
    className: "display"
  }, o.t), /*#__PURE__*/React.createElement("p", {
    className: "muted"
  }, o.b))))));
}

/* ---------- parcours comparator ---------- */
function Parcours() {
  const [km, setKm] = useState(23);
  const p = PARCOURS[km];
  const color = p.tone === "accent" ? "var(--accent-safe)" : "var(--gold-ink)";
  return /*#__PURE__*/React.createElement("section", {
    className: "section cream-2",
    id: "parcours"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow center",
    style: {
      justifyContent: "center"
    }
  }, "Les parcours"), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, "Deux parcours,", /*#__PURE__*/React.createElement("br", null), "une m\xEAme aventure")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginBottom: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "par-tabs"
  }, /*#__PURE__*/React.createElement("button", {
    className: "par-tab" + (km === 23 ? " on" : ""),
    onClick: () => setKm(23),
    "data-tab": "23"
  }, "Trail Exp\xE9rience - 23 km"), /*#__PURE__*/React.createElement("button", {
    className: "par-tab" + (km === 15 ? " on" : ""),
    onClick: () => setKm(15),
    "data-tab": "15"
  }, "Trail D\xE9couverte - 15 km"))), /*#__PURE__*/React.createElement("div", {
    className: "card par-card",
    key: km
  }, /*#__PURE__*/React.createElement("div", {
    className: "par-left"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "chip par-role",
    style: {
      borderColor: color,
      color: color
    }
  }, p.role, /*#__PURE__*/React.createElement("span", {
    className: "sr-only"
  }, " - ", p.km, " km")), /*#__PURE__*/React.createElement("div", {
    className: "par-km"
  }, p.km, /*#__PURE__*/React.createElement("span", {
    className: "u"
  }, "KM")), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      marginTop: 14,
      maxWidth: 420
    },
    "data-comment-anchor": "caf89cb235-p-160-13"
  }, p.desc), /*#__PURE__*/React.createElement("div", {
    className: "par-stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "par-stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "trend",
    s: 15
  }), " D\xE9nivel\xE9 +/-"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, p.dplus, " ", /*#__PURE__*/React.createElement("small", null, "m"))), /*#__PURE__*/React.createElement("div", {
    className: "par-stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "mountain",
    s: 15
  }), " Altitude"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, p.altMin, "-", p.altMax, " ", /*#__PURE__*/React.createElement("small", null, "m"))), /*#__PURE__*/React.createElement("div", {
    className: "par-stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "users",
    s: 15
  }), " Dossards max"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, p.coureurs)), /*#__PURE__*/React.createElement("div", {
    className: "par-stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "clock",
    s: 15
  }), " Barri\xE8re horaire"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, p.barriere))), /*#__PURE__*/React.createElement("div", {
    className: "par-meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "clock",
    s: 15
  }), " D\xE9part ", p.depart), /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "pin",
    s: 15
  }), " ", window.TRACES && window.TRACES[p.km] && window.TRACES[p.km].nbCommunes || (p.km === 23 ? 4 : 3), " communes travers\xE9es")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      marginTop: 18,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "btn btn-gold is-disabled",
    "aria-disabled": "true",
    style: {
      justifyContent: "center",
      flex: "1 1 0",
      minWidth: 150
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "arrowDown",
    s: 16
  }), " Trac\xE9 GPX \xE0 venir"), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gold",
    href: REGLEMENT_PDF,
    target: "_blank",
    rel: "noopener",
    "data-cta": "reglement-parcours-" + p.km + "km",
    style: {
      justifyContent: "center",
      flex: "1 1 0",
      minWidth: 150
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "arrowDown",
    s: 16
  }), " R\xE8glement sportif (PDF)"), SHOW_GPX && /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gold",
    href: "assets/trail_chaumuzy_" + p.km + "km.gpx",
    download: true
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "arrowDown",
    s: 16
  }), " T\xE9l\xE9charger le trac\xE9 (.gpx)"))), /*#__PURE__*/React.createElement("div", {
    className: "par-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "elev-h"
  }, /*#__PURE__*/React.createElement("span", null, "Trac\xE9 du parcours (en cours de validation aupr\xE8s des autorit\xE9s locales)"), /*#__PURE__*/React.createElement("span", null, p.km, " km")), /*#__PURE__*/React.createElement(RouteMap, {
    trace: window.TRACES && window.TRACES[p.km],
    color: p.tone === "accent" ? "var(--accent)" : "var(--gold)"
  }), /*#__PURE__*/React.createElement("div", {
    className: "elev-h",
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("span", null, "Profil d'\xE9l\xE9vation"), /*#__PURE__*/React.createElement("span", null, "D+/D- ", p.dplus, " m")), /*#__PURE__*/React.createElement(ElevationProfile, {
    points: p.elev,
    dplus: p.dplus,
    altMin: p.altMin,
    altMax: p.altMax,
    dist: p.dist,
    color: p.tone === "accent" ? "var(--accent)" : "var(--gold)"
  })))));
}

/* ---------- programme ---------- */
function Programme() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section",
    id: "programme"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow center",
    style: {
      justifyContent: "center"
    }
  }, "Le week-end"), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, "Programme 2027")), /*#__PURE__*/React.createElement(Reveal, {
    className: "js-reveal-root"
  }, /*#__PURE__*/React.createElement("div", {
    className: "agenda"
  }, PROG.map((p, i) => /*#__PURE__*/React.createElement("div", {
    className: "agenda-row" + (p.key ? " key" : ""),
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "when"
  }, /*#__PURE__*/React.createElement("div", {
    className: "d"
  }, p.d), /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, p.t)), /*#__PURE__*/React.createElement("div", {
    className: "what"
  }, p.key && /*#__PURE__*/React.createElement("span", {
    className: "bolt"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "bolt",
    s: 20
  })), p.w), /*#__PURE__*/React.createElement("div", {
    className: "tag-sm"
  }, p.gps ? /*#__PURE__*/React.createElement("a", {
    className: "tag-gps",
    href: p.gps,
    target: "_blank",
    rel: "noopener",
    title: "Ouvrir dans Google Maps",
    "aria-label": "Itinéraire vers " + p.tag
  }, /*#__PURE__*/React.createElement("span", {
    className: "gps-pin"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "pin",
    s: 17
  })), " ", p.tag) : p.tag)))))));
}

/* ---------- inscriptions ---------- */
const MEET_B2B = "https://cal.com/mathieu-boutroux-b9ho3g/15min";

/* B2B enterprise offer - premium pack + interactive quote simulator + brochure lead */
const B2B_UNIT = 50; // € / dossard
function B2BOffer() {
  const incl = ["Dossards groupés (à partir de 5 coureurs)", "Inscription centralisée + facture unique", "Logo entreprise sur la page partenaires", "Visibilité sur la zone d'arrivée", "Ravitaillement et espace d'accueil dédié", "Photos de l'équipe offertes"];
  const [n, setN] = useState(10);
  const total = n * B2B_UNIT;
  return /*#__PURE__*/React.createElement(Reveal, {
    className: "card b2b b2b-premium",
    id: "entreprise"
  }, /*#__PURE__*/React.createElement("div", {
    className: "b2b-prem-left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Pack entreprise premium"), /*#__PURE__*/React.createElement("h3", null, "Vivez le trail", /*#__PURE__*/React.createElement("br", null), "en \xE9quipe"), /*#__PURE__*/React.createElement("p", {
    className: "muted"
  }, "F\xE9d\xE9rez vos collaborateurs autour d'un d\xE9fi sportif et convivial, au c\u0153ur du vignoble champenois. Coh\xE9sion, marque employeur et d\xE9marche RSE en une journ\xE9e."), /*#__PURE__*/React.createElement("div", {
    className: "b2b-sim"
  }, /*#__PURE__*/React.createElement("div", {
    className: "b2b-sim-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2b-sim-lab"
  }, "Votre \xE9quipe"), /*#__PURE__*/React.createElement("div", {
    className: "b2b-stepper"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setN(Math.max(5, n - 1)),
    "aria-label": "Moins"
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    className: "b2b-stepper-n"
  }, n, /*#__PURE__*/React.createElement("small", null, "coureurs")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setN(Math.min(100, n + 1)),
    "aria-label": "Plus"
  }, "+"))), /*#__PURE__*/React.createElement("input", {
    className: "b2b-range",
    type: "range",
    min: "5",
    max: "100",
    value: n,
    onChange: e => setN(+e.target.value),
    "aria-label": "Nombre de coureurs"
  }), /*#__PURE__*/React.createElement("div", {
    className: "b2b-sim-total"
  }, /*#__PURE__*/React.createElement("span", null, "Budget estim\xE9"), /*#__PURE__*/React.createElement("b", null, total.toLocaleString("fr-FR"), " \u20AC"), /*#__PURE__*/React.createElement("small", null, "soit ", B2B_UNIT, " \u20AC / dossard"))), /*#__PURE__*/React.createElement("div", {
    className: "b2b-cta-row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary",
    href: MEET_B2B,
    target: "_blank",
    rel: "noopener"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "calendar",
    s: 16
  }), " \xC9changer avec l'organisateur"))), /*#__PURE__*/React.createElement("div", {
    className: "b2b-prem-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "b2b-incl-title"
  }, "Inclus dans le pack"), /*#__PURE__*/React.createElement("ul", {
    className: "b2b-incl"
  }, incl.map((x, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "award",
    s: 17
  }), " ", x))), /*#__PURE__*/React.createElement("div", {
    className: "b2b-rse"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "leaf",
    s: 16
  }), " Course \xE9co-responsable, un cadre id\xE9al pour votre communication RSE.")));
}
function TarifCard({
  km,
  tone,
  tiers
}) {
  const color = tone === "accent" ? "var(--accent-safe)" : "var(--gold-ink)";
  return /*#__PURE__*/React.createElement(Reveal, {
    className: "card tarif",
    d: tone === "accent" ? 0 : 1,
    style: {
      borderTopColor: color,
      borderTopWidth: 4,
      borderTopStyle: "solid"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "km"
  }, km, /*#__PURE__*/React.createElement("span", {
    className: "u",
    style: {
      color
    }
  }, "KM")), /*#__PURE__*/React.createElement("span", {
    className: "chip",
    style: {
      borderColor: color,
      color
    }
  }, km === 15 ? 300 : 200, " dossards max")), /*#__PURE__*/React.createElement("div", {
    className: "tarif-rows"
  }, tiers.map((t, i) => /*#__PURE__*/React.createElement("div", {
    className: "tarif-row",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "lab"
  }, t.l), /*#__PURE__*/React.createElement("div", {
    className: "qte"
  }, /*#__PURE__*/React.createElement("b", null, t.q), " dossards"), /*#__PURE__*/React.createElement("div", {
    className: "pr"
  }, t.p)))), /*#__PURE__*/React.createElement("a", _extends({
    className: "btn btn-primary tarif-cta"
  }, reg("tarif-" + km + "km", km)), "S'inscrire au ", km, " km"));
}
function Inscriptions() {
  const t18 = [{
    l: "Tarif de lancement",
    p: "20 €",
    q: 50
  }, {
    l: "Plein tarif",
    p: "25 €",
    q: 250
  }];
  const t24 = [{
    l: "Tarif de lancement",
    p: "25 €",
    q: 50
  }, {
    l: "Plein tarif",
    p: "30 €",
    q: 150
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "section cream-2",
    id: "inscriptions"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center",
    style: {
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow center",
    style: {
      justifyContent: "center"
    }
  }, "Inscriptions ouvertes"), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, "Tarifs et inscription")), SHOW_GAUGE && /*#__PURE__*/React.createElement(DossardGauge, null), SHOW_GAUGE && /*#__PURE__*/React.createElement(EarlyBird, null), /*#__PURE__*/React.createElement("div", {
    className: "tarif-grid"
  }, /*#__PURE__*/React.createElement(TarifCard, {
    km: 15,
    tone: "gold",
    tiers: t18
  }), /*#__PURE__*/React.createElement(TarifCard, {
    km: 23,
    tone: "accent",
    tiers: t24
  }), /*#__PURE__*/React.createElement("div", {
    className: "tarif-perk tarif-perk-shared"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "award",
    s: 20
  }), /*#__PURE__*/React.createElement("span", null, "Une r\xE9duction de 2 \u20AC est offerte pour les licenci\xE9(e)s FFA"))), /*#__PURE__*/React.createElement("div", {
    className: "req"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "fileCheck",
    s: 16
  }), " Licence FFA ou PPS + pi\xE8ce d'identit\xE9 requis lors du retrait des dossards."), SHOW_B2B && /*#__PURE__*/React.createElement(B2BOffer, null)));
}

/* ---------- B2C urgency: dossard gauge + early-bird (par quota) ----------
   Chiffres pilotés par dossards.json. La barre se remplit à l'apparition;
   l'early bird s'appuie sur le nombre de dossards (earlyBirdThreshold), pas sur une date. */
const DOSSARDS = {
  total: 500,
  categories: [{
    label: "Club",
    sold: 0,
    quota: 100
  }, {
    label: "Grand Public",
    sold: 0,
    quota: 375
  }]
}; // valeurs de repli si dossards.json est indisponible (ex. fichier unique hors-ligne)

function DossardGauge() {
  const [ref, seen] = useInView();
  const [data, setData] = useState(DOSSARDS);
  // Pilotée par dossards.json (reflète le nombre d'inscrits Miles Republic).
  // Mettez à jour ce fichier depuis votre espace organisateur Miles Republic - ou via un script de synchro.
  useEffect(() => {
    let on = true;
    const load = () => fetch("dossards.json", {
      cache: "no-store"
    }).then(r => r.ok ? r.json() : null).then(d => {
      if (on && d && Array.isArray(d.categories)) setData(d);
    }).catch(() => {});
    load();
    const id = setInterval(load, 120000); // rafraîchit toutes les 2 min
    return () => {
      on = false;
      clearInterval(id);
    };
  }, []);
  const cats = data.categories || [];
  const total = data.total || cats.reduce((s, c) => s + (c.quota || 0), 0) || 500;
  const sold = Math.min(cats.reduce((s, c) => s + (c.sold || 0), 0), total);
  const pct = Math.min(100, Math.round(sold / total * 100));
  const left = total - sold;
  const updated = data.updated ? new Date(data.updated).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }) : null;
  const almostFull = pct >= 80;
  const regUrl = data.registrationUrl || "";
  return /*#__PURE__*/React.createElement("div", {
    className: "gauge",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "gauge-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gauge-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gauge-num"
  }, sold), /*#__PURE__*/React.createElement("span", {
    className: "gauge-tot"
  }, "/ ", total, " dossards r\xE9serv\xE9s")), left > 0 ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-left" + (almostFull ? " hot" : "")
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "bolt",
    s: 15
  }), " Plus que ", left, " places") : /*#__PURE__*/React.createElement("span", {
    className: "gauge-left hot"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "bolt",
    s: 15
  }), " Complet")), /*#__PURE__*/React.createElement("div", {
    className: "gauge-track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gauge-fill",
    style: {
      width: seen ? pct + "%" : "0%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "gauge-quotas"
  }, cats.map((c, i) => {
    const q = c.quota || 0;
    const cs = Math.min(c.sold || 0, q);
    const cpct = q ? Math.min(100, Math.round(cs / q * 100)) : 0;
    const cleft = Math.max(0, q - cs);
    const cfull = cleft === 0;
    return /*#__PURE__*/React.createElement("div", {
      className: "quota",
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      className: "quota-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "quota-label"
    }, c.label), /*#__PURE__*/React.createElement("span", {
      className: "quota-left" + (cfull ? " full" : "")
    }, cfull ? "Complet" : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, cs), " / ", q, " places"))), /*#__PURE__*/React.createElement("div", {
      className: "quota-track"
    }, /*#__PURE__*/React.createElement("div", {
      className: "quota-fill cat" + i,
      style: {
        width: seen ? cpct + "%" : "0%"
      }
    })));
  })), /*#__PURE__*/React.createElement("div", {
    className: "gauge-foot muted"
  }, updated ? "Quotas mis à jour au " + updated : "Quotas sur la billetterie Miles Republic"), regUrl && /*#__PURE__*/React.createElement("a", {
    className: "btn btn-primary gauge-cta",
    href: regUrl,
    target: "_blank",
    rel: "noopener"
  }, "S'inscrire sur Miles Republic ", /*#__PURE__*/React.createElement(Icon, {
    n: "arrow",
    s: 16
  })));
}
const EARLYBIRD_THRESHOLD = 100; // repli : nombre de dossards au tarif early bird (logique quota, piloté par dossards.json)

function EarlyBird() {
  const [data, setData] = useState({
    threshold: EARLYBIRD_THRESHOLD,
    sold: 0
  });
  useEffect(() => {
    let on = true;
    fetch("dossards.json", {
      cache: "no-store"
    }).then(r => r.ok ? r.json() : null).then(d => {
      if (!on || !d) return;
      const sold = Array.isArray(d.categories) ? d.categories.reduce((s, c) => s + (c.sold || 0), 0) : 0;
      setData({
        threshold: d.earlyBirdThreshold || EARLYBIRD_THRESHOLD,
        sold
      });
    }).catch(() => {});
    return () => {
      on = false;
    };
  }, []);
  const threshold = data.threshold;
  const left = Math.max(0, threshold - data.sold);
  const done = left === 0;
  return /*#__PURE__*/React.createElement(Reveal, {
    className: "earlybird"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eb-left"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eb-badge"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "bolt",
    s: 16
  }), " Early bird"), /*#__PURE__*/React.createElement("div", {
    className: "eb-text"
  }, /*#__PURE__*/React.createElement("b", null, done ? "Tarif early bird épuisé - tarif standard en vigueur" : "Tarif préférentiel sur les " + threshold + " premiers dossards"), /*#__PURE__*/React.createElement("span", null, done ? "Les premiers dossards au tarif réduit ont tous trouvé preneur." : "Jusqu'à 5 € d'économie par dossard. Réservé aux premiers inscrits."))), /*#__PURE__*/React.createElement("div", {
    className: "eb-count"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eb-days"
  }, left), /*#__PURE__*/React.createElement("span", {
    className: "eb-unit"
  }, done ? "place early bird" : "places early bird")));
}

/* ---------- add to calendar ---------- */
function AddToCalendar() {
  // Google Calendar pre-filled link (UTC times: 23km start 09:30 local = 07:30Z)
  const g = "https://calendar.google.com/calendar/render?action=TEMPLATE" + "&text=" + encodeURIComponent("Trail de Chaumuzy 2027") + "&dates=20270404T073000Z/20270404T120000Z" + "&details=" + encodeURIComponent("1re édition. Deux parcours nature au cœur du vignoble champenois. Infos : https://www.traildechaumuzy.fr") + "&location=" + encodeURIComponent("Foyer Rural de Chaumuzy, 33 rue du Capitaine Chesnais, 51170 Chaumuzy");
  return /*#__PURE__*/React.createElement("div", {
    className: "cal-block"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cal-label"
  }, "Ajouter au calendrier"), /*#__PURE__*/React.createElement("div", {
    className: "cal-row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gold",
    href: "assets/trail-chaumuzy-2027.ics",
    download: true
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "calendar",
    s: 16
  }), " Apple - Outlook (.ics)"), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-ghost-dark cal-google",
    href: g,
    target: "_blank",
    rel: "noopener"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "calendar",
    s: 16
  }), " Google Agenda")));
}

/* ---------- partenaires ---------- */
/* Mur de logos partenaires masqué tant qu'il n'y a pas de partenaires réels à afficher.
   Repasser à true pour réafficher Partenaire titre / Officiels / Communes / Mécènes. */
const SHOW_PARTNER_WALL = false;
/* PLACEHOLDER perks - à valider par l'organisateur. */
const PARTNER_TIERS = [{
  name: "Partenaire titre",
  price: "5 000 €",
  tone: "accent",
  featured: true,
  slots: "1 exclusivité",
  perks: ["Naming « présenté par »", "Logo dominant sur tous supports", "Arche d'arrivée + dossards", "10 dossards offerts", "Prise de parole podium"]
}, {
  name: "Partenaire officiel",
  price: "1 500 €",
  tone: "gold",
  slots: "4 places",
  total: 4,
  taken: 0,
  perks: ["Logo sur banderoles et site", "Stand sur le village course", "5 dossards offerts", "Mention réseaux sociaux"]
}];
function Partenaires() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section",
    id: "partenaires"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow center",
    style: {
      justifyContent: "center"
    }
  }, "Devenez partenaire"), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, "Associez votre marque", /*#__PURE__*/React.createElement("br", null), "\xE0 l'\xE9v\xE9nement"), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      maxWidth: 720,
      margin: "0 auto"
    }
  }, "Une 1", /*#__PURE__*/React.createElement("sup", null, "re"), " \xE9dition, 500 coureurs et 4 communes du vignoble champenois\xA0: une visibilit\xE9 locale forte pour votre entreprise. Id\xE9al pour associer votre marque \xE0 un \xE9v\xE9nement sportif \xE9co-responsable en Champagne, f\xE9d\xE9rer vos \xE9quipes ou soutenir le sport de territoire.", /*#__PURE__*/React.createElement("br", null), "Trois niveaux d'engagement, \xE0 votre image.")), /*#__PURE__*/React.createElement("div", {
    className: "tier-grid tier-grid-2"
  }, PARTNER_TIERS.map(tr => {
    const color = tr.tone === "accent" ? "var(--accent-safe)" : tr.tone === "gold" ? "var(--gold-ink)" : "var(--ink)";
    const left = tr.total != null ? tr.total - tr.taken : null;
    return /*#__PURE__*/React.createElement(Reveal, {
      className: "tier" + (tr.featured ? " tier-feat" : "") + (tr.sold ? " tier-sold" : ""),
      key: tr.name
    }, tr.sold ? /*#__PURE__*/React.createElement("div", {
      className: "tier-ribbon tier-ribbon-sold"
    }, "R\xE9serv\xE9 2027") : tr.featured && /*#__PURE__*/React.createElement("div", {
      className: "tier-ribbon"
    }, "Le plus visible"), /*#__PURE__*/React.createElement("div", {
      className: "tier-name",
      style: {
        color
      }
    }, tr.name), /*#__PURE__*/React.createElement("div", {
      className: "tier-slots"
    }, tr.sold ? /*#__PURE__*/React.createElement("span", {
      className: "tier-soldtag"
    }, "Exclusivit\xE9 attribu\xE9e") : left != null ? /*#__PURE__*/React.createElement("span", {
      className: "tier-left"
    }, /*#__PURE__*/React.createElement("b", null, left), " / ", tr.total, " places restantes") : tr.slots), /*#__PURE__*/React.createElement("div", {
      className: "tier-price"
    }, tr.sold ? "Exclusivité" : /*#__PURE__*/React.createElement("span", {
      style: {
        visibility: "hidden"
      }
    }, tr.price)), tr.sold ? /*#__PURE__*/React.createElement("div", {
      className: "tier-soldmsg"
    }, /*#__PURE__*/React.createElement("div", {
      className: "tier-partner"
    }, /*#__PURE__*/React.createElement("div", {
      className: "tier-partner-logo"
    }, /*#__PURE__*/React.createElement("img", {
      src: "assets/logo-chaumuzy.webp",
      alt: "Blason de la Commune de Chaumuzy"
    })), /*#__PURE__*/React.createElement("div", {
      className: "tier-partner-name"
    }, "Commune de", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("strong", null, "Chaumuzy"))), /*#__PURE__*/React.createElement("p", {
      className: "tier-soldmsg-sub"
    }, "Partenaire titre de cette 1", /*#__PURE__*/React.createElement("sup", null, "re"), " \xE9dition - visibilit\xE9 maximale et exclusivit\xE9. Rendez-vous en 2028 pour ce palier.")) : /*#__PURE__*/React.createElement("ul", {
      className: "tier-perks"
    }, tr.perks.map((p, i) => /*#__PURE__*/React.createElement("li", {
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      className: "tier-check",
      style: {
        color
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      n: "award",
      s: 15
    })), " ", p))), tr.sold ? /*#__PURE__*/React.createElement("span", {
      className: "btn btn-sold",
      "aria-disabled": "true"
    }, /*#__PURE__*/React.createElement(Icon, {
      n: "award",
      s: 16
    }), " Exclusivit\xE9 attribu\xE9e") : /*#__PURE__*/React.createElement("a", {
      className: "btn " + (tr.featured ? "btn-primary" : "btn-gold"),
      href: MEET_B2B,
      target: "_blank",
      rel: "noopener",
      style: {
        width: "100%",
        justifyContent: "center"
      }
    }, "En savoir plus"));
  })), SHOW_PARTNER_WALL && /*#__PURE__*/React.createElement("div", {
    className: "part-wall"
  }, /*#__PURE__*/React.createElement(Reveal, {
    className: "js-reveal-root",
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "part-tier",
    style: {
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("h4", null, "Partenaire titre"), /*#__PURE__*/React.createElement("div", {
    className: "logo-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "logo-slot lg logo-filled"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/logo-chaumuzy.webp",
    alt: "Blason de la Commune de Chaumuzy"
  }), /*#__PURE__*/React.createElement("span", null, "Commune de Chaumuzy")))), /*#__PURE__*/React.createElement("div", {
    className: "part-tier",
    style: {
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("h4", null, "Partenaires officiels"), /*#__PURE__*/React.createElement("div", {
    className: "logo-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "logo-slot"
  }, "Partenaire 01"), /*#__PURE__*/React.createElement("div", {
    className: "logo-slot"
  }, "Partenaire 02"))), /*#__PURE__*/React.createElement("div", {
    className: "part-tier",
    style: {
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("h4", null, "Communes partenaires"), /*#__PURE__*/React.createElement("div", {
    className: "logo-row"
  }, COMMUNES.filter(c => c.nm !== "Chaumuzy").map(c => /*#__PURE__*/React.createElement("div", {
    className: "logo-slot commune-slot sm" + (c.logo ? " logo-filled" : ""),
    key: c.nm
  }, c.logo ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    src: c.logo,
    alt: "Blason de " + c.nm
  }), /*#__PURE__*/React.createElement("span", null, c.nm)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "blason",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "shield",
    s: 20
  })), c.nm))))), /*#__PURE__*/React.createElement("div", {
    className: "part-tier",
    style: {
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("h4", null, "M\xE9c\xE8nes"), /*#__PURE__*/React.createElement("div", {
    className: "logo-row"
  }, [1, 2, 3, 4].map(n => /*#__PURE__*/React.createElement("div", {
    className: "logo-slot sm",
    key: n
  }, "M\xE9c\xE8ne 0", n))))))));
}

/* ---------- FAQ ----------
   Contenu aligné sur le Règlement sportif 2027 (mise à jour du 28 octobre 2026). */
const REGLEMENT_PDF = "assets/reglement-sportif-trail-chaumuzy-2027.pdf";
/* Typo française : espace insécable avant ? ! : ; pour éviter les signes orphelins en début de ligne. */
const nb = t => typeof t === "string" ? t.replace(/ ([?!:;»])/g, "\u00A0$1").replace(/« /g, "«\u00A0") : t;
const FAQ = [{
  q: "Comment puis-je m'inscrire ?",
  a: "Les inscriptions sont ouvertes, exclusivement en ligne sur la plateforme Miles Republic, dans la limite de 500 dossards : 200 sur le 23 km et 300 sur le 15 km. Aucune inscription n'est prise sur place. Votre inscription est validée après paiement, acceptation du règlement sportif et envoi de votre licence ou PPS. Une réduction de 2 € est offerte pour les licencié(e)s FFA.",
  regInline: true
}, {
  q: "Où consulter le règlement sportif ?",
  a: "Le règlement sportif 2027 (mise à jour du 28 octobre 2026) est consultable et téléchargeable en PDF. Son acceptation est obligatoire lors de l'inscription sur Miles Republic, par case à cocher valant signature.",
  link: {
    href: REGLEMENT_PDF,
    label: "Télécharger le règlement (PDF)"
  }
}, {
  q: "Quels documents dois-je fournir ?",
  a: "Au choix : une licence FFA Athlé Compétition, Athlé Running ou Athlé Entreprise en cours de validité (les licences Santé, Encadrement et Découverte ne sont pas acceptées), ou une attestation Pass Prévention Santé (PPS) délivrée par la FFA sur pps.athle.fr, datée de moins d'un an. Les licences d'autres fédérations ne sont acceptées que si elles figurent sur la liste des partenariats reconnus par la FFA. Les licences étrangères ne le sont pas : les coureurs étrangers doivent fournir un PPS. Le document est demandé à l'inscription, et au plus tard au retrait du dossard. Coureurs mineurs (15 km) : une autorisation parentale signée est également demandée."
}, {
  q: "Où et quand retirer mon dossard ?",
  a: "Au Foyer Rural de Chaumuzy (33 rue du Capitaine Chesnais), le dimanche 4 avril 2027 de 7h00 à 9h00 pour le 23 km et de 7h00 à 10h00 pour le 15 km, sur présentation d'une pièce d'identité et de votre licence ou PPS, ainsi que de l'autorisation parentale pour les mineurs. Aucun dossard n'est délivré après ces horaires ni envoyé par courrier. Le retrait par un tiers est possible avec une procuration et les pièces du participant. Le dossard se porte visible sur le devant, ceinture porte-dossard acceptée, sans être plié ni masqué."
}, {
  q: "Où se garer le jour de la course ?",
  a: "Un parking gratuit est fléché à proximité de la zone départ et arrivée, à Chaumuzy. Nous vous recommandons le covoiturage : l'accès au village est limité le matin de l'épreuve. Chaumuzy se situe au cœur de la Montagne de Reims, à environ 30 minutes de Reims et d'Épernay."
}, {
  q: "Combien y a-t-il de ravitaillements ?",
  a: "Un point de ravitaillement sur chaque parcours, à La Neuville‑aux‑Larris (Place du Général de Gaulle) : eau, boissons énergétiques, fruits secs et fruits frais. Un ravitaillement complet vous attend à l'arrivée, au Foyer Rural de Chaumuzy. Chacun remplit lui-même son contenant : aucun gobelet jetable n'est fourni. Les déchets se jettent uniquement dans les zones de propreté, de 20 m avant à 100 m après le ravitaillement."
}, {
  q: "Le matériel est-il imposé ?",
  a: "Oui, les épreuves se courent en semi-autonomie. Sont obligatoires sur les deux parcours : couverture de survie, réserve d'eau d'au moins 0,5 L, téléphone mobile chargé avec le numéro du PC course enregistré et le son activé, sifflet, gobelet ou contenant réutilisable personnel, et dossard visible sur le devant. Chaque élément manquant entraîne une pénalité de 5 minutes. Conseillés : réserve alimentaire, veste coupe-vent, casquette ou gants selon la météo, petite trousse de premiers soins. Les bâtons sont autorisés, à conserver du départ à l'arrivée. Les écouteurs sont tolérés si vous restez audible des consignes."
}, {
  q: "Y a-t-il un âge minimum ?",
  a: "Oui, selon les catégories d'âge FFA appliquées au kilomètre-effort. Le Trail 23 km (27,1 km-effort) est réservé aux Espoirs (U23) et au-delà, soit les coureurs nés en 2007 et avant. Le Trail 15 km (17,7 km-effort) est ouvert aux Juniors (U20) et au-delà, soit les coureurs nés en 2009 et avant. La catégorie est contrôlée à l'inscription et au retrait du dossard : toute inscription non conforme est refusée, sans remboursement."
}, {
  q: "Y a-t-il une barrière horaire ?",
  a: "Oui : 3h30 de course sur le 23 km et 2h30 sur le 15 km. Au-delà, le concurrent est mis hors course : il suit les consignes des serre-files et remet son dossard et sa puce. Tout abandon doit être signalé au plus tôt à un membre de l'organisation."
}, {
  q: "Les courses sont-elles chronométrées ?",
  a: "Oui, par puce électronique, avec un classement pour chaque épreuve. Les résultats officiels sont publiés en ligne à l'issue de la course. Les réclamations se font par écrit auprès du directeur de course, dans les 30 minutes suivant l'affichage des résultats. Sont récompensés, sans cumul, les trois premiers hommes et les trois premières femmes au scratch de chaque épreuve, ainsi que le premier et la première de chaque catégorie d'âge. Les distances n'étant pas officielles au sens FFA, elles ne permettent ni record ni points au classement des clubs."
}, {
  q: "Que se passe-t-il en cas de mauvais temps ?",
  a: "En début de printemps, la météo peut être changeante : pluie, vent, sols glissants. En cas de force majeure ou de danger pour les coureurs, l'organisation peut basculer sur un parcours de repli, modifier les horaires ou les barrières horaires, neutraliser une portion, reporter ou annuler l'épreuve. Aucun remboursement ne peut alors être exigé ; selon les circonstances, un report, un avoir ou un remboursement partiel pourra être proposé."
}, {
  q: "Les accompagnants peuvent-ils suivre les coureurs ?",
  a: "Non. Pour des raisons de sécurité, les suiveurs, accompagnants à vélo, poussettes et animaux, même tenus en laisse, sont interdits sur les parcours. Les ravitaillements organisés par des proches en dehors des zones prévues sont interdits et passibles de mise hors course. Vos supporters sont les bienvenus sur la zone départ et arrivée."
}, {
  q: "Quel dispositif de sécurité est prévu ?",
  a: "Un dispositif de secours adapté à 500 coureurs : secouristes d'une association agréée, médecin de course, ambulance et défibrillateur au Foyer Rural de Chaumuzy, avec une prise en charge possible en tout point du parcours en moins de 30 minutes. Des signaleurs sécurisent les traversées de routes, une équipe de tête et des serre-files ferment le parcours. Chaque coureur s'engage à porter assistance à un concurrent en difficulté jusqu'à l'arrivée des secours. Le trail sollicite fortement le cœur : ne prenez pas le départ en cas de fièvre ou d'état grippal et signalez sans délai tout malaise ou douleur thoracique."
}, {
  q: "Le trail est-il éco-responsable ?",
  a: "Oui. Aucun gobelet jetable sur les ravitaillements, produits locaux et de saison, balisage retiré après l'épreuve. Les coureurs restent sur les sentiers balisés, sans couper les virages, et respectent les vignes, les cultures et la faune. Il est interdit de fumer sur les parcours (risque incendie). Le covoiturage est encouragé. L'organisation suit une démarche RSE inspirée de la norme ISO 20121."
}, {
  q: "Puis-je annuler ou céder mon dossard ?",
  a: "L'engagement est personnel, ferme et définitif : l'inscription ne bénéficie d'aucun droit de rétractation (article L.221-28 du Code de la consommation) et n'ouvre droit à aucun remboursement de la part de l'organisateur. En revanche, si vous ne pouvez plus participer, vous pouvez céder votre dossard via la plateforme Miles Republic : c'est la seule voie autorisée. Tout échange en dehors de la plateforme expose le porteur et le titulaire initial à la mise hors course. Pour vous protéger, souscrivez l'assurance annulation BEticketing Sans Justificatif d'Assur Connect, proposée lors de l'inscription sur Miles Republic : elle rembourse les droits d'inscription dans les conditions de l'assureur. La demande se fait en ligne au plus tard à la fin du deuxième jour suivant l'épreuve."
}, {
  q: "Suis-je assuré pendant la course ?",
  a: "L'organisation a souscrit une assurance responsabilité civile couvrant les participants pendant l'épreuve. Pour les dommages corporels, les licenciés FFA bénéficient des garanties de leur licence. Pour les non-licenciés, l'organisation recommande l'assurance individuelle accident BEsafe d'Assur Connect, proposée lors de l'inscription : frais médicaux, frais de recherche et de secours, assistance rapatriement. Chaque coureur reste responsable de ses effets personnels.",
  inlineLink: {
    text: "BEsafe",
    href: "https://assur-connect.com/cg-besafe/"
  }
}, {
  q: "Proposez-vous une offre pour les entreprises ?",
  a: "Oui. Le Pack entreprise (50 € / dossard) permet d'engager une équipe avec inscription centralisée, facture unique et visibilité de votre marque.",
  link: {
    href: MEET_B2B,
    label: "Réserver un rendez-vous de 15 min"
  }
}];
;
function FaqItem({
  item,
  open,
  onToggle
}) {
  const bodyRef = useRef(null);
  return /*#__PURE__*/React.createElement("div", {
    className: "faq-item" + (open ? " open" : "")
  }, /*#__PURE__*/React.createElement("button", {
    className: "faq-q",
    onClick: onToggle,
    "aria-expanded": open,
    "data-faq": item.q
  }, /*#__PURE__*/React.createElement("span", null, nb(item.q)), /*#__PURE__*/React.createElement("span", {
    className: "faq-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "chevronDown",
    s: 22
  }))), /*#__PURE__*/React.createElement("div", {
    className: "faq-a",
    style: {
      maxHeight: open ? bodyRef.current ? bodyRef.current.scrollHeight + 24 : 400 : 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    ref: bodyRef
  }, item.inlineLink ? nb(item.a).split(item.inlineLink.text).map((part, k, arr) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, part, k < arr.length - 1 && /*#__PURE__*/React.createElement("a", {
    href: item.inlineLink.href,
    target: "_blank",
    rel: "noopener",
    style: {
      color: "var(--accent-safe)",
      fontWeight: 600
    }
  }, item.inlineLink.text))) : item.regInline ? nb(item.a).split("Miles Republic").map((part, k, arr) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: k
  }, part, k < arr.length - 1 && /*#__PURE__*/React.createElement("a", _extends({}, reg("faq-reponse"), {
    style: {
      color: "var(--accent-safe)",
      fontWeight: 600
    }
  }), "Miles Republic"))) : nb(item.a), item.link && /*#__PURE__*/React.createElement(React.Fragment, null, " ", /*#__PURE__*/React.createElement("a", {
    href: item.link.href,
    target: "_blank",
    rel: "noopener",
    "data-cta": item.link.href === REGLEMENT_PDF ? "reglement-faq" : undefined,
    style: {
      color: "var(--accent-safe)",
      fontWeight: 600
    }
  }, item.link.label)))));
}
/* ---------- bénévoles ----------
   Section « Devenez bénévole » : recrutement direct via Synapse Crew.
   Utilise Icon et Reveal (hifi-ui.js) et les classes existantes (section, wrap, section-head, eyebrow, display, lead, btn). */
/* r = code du recruteur « Site internet » dans Synapse Crew : les bénévoles inscrits depuis le site lui sont rattachés. */
const VOLUNTEER_URL = "https://synapse-crew.vercel.app/inscription/trail-de-chaumuzy?r=c1165979cd";
const volunteerLink = where => ({
  href: VOLUNTEER_URL + "&utm_source=traildechaumuzy.fr&utm_medium=site&utm_campaign=benevoles-2027&utm_content=" + where,
  target: "_blank",
  rel: "noopener",
  "data-cta": "benevoles-" + where
});
const MISSIONS_BENEVOLES = [{
  icon: "shield",
  name: "Signaleur ou signaleuse",
  desc: "Sécuriser une traversée de route au passage des coureurs.",
  when: "Dimanche matin",
  note: "Majeur(e) et titulaire du permis"
}, {
  icon: "droplet",
  name: "Ravitaillement",
  desc: "Préparer boissons et encas, et encourager chaque coureur.",
  when: "Dimanche matin"
}, {
  icon: "users",
  name: "Accueil coureurs",
  desc: "Remise des dossards, consigne, informations et médailles.",
  when: "Dimanche, dès 6 h 30"
}, {
  icon: "route",
  name: "Balisage",
  desc: "Poser, vérifier puis retirer le balisage des parcours.",
  when: "Samedi après-midi ou dimanche"
}, {
  icon: "flag",
  name: "Sécurité course",
  desc: "Ouvrir la course ou fermer la marche en serre-file.",
  when: "Dimanche matin"
}, {
  icon: "mountain",
  name: "Logistique",
  desc: "Monter et démonter les zones de départ et d'arrivée.",
  when: "Samedi ou dimanche après-midi"
}];
const ATOUTS_BENEVOLES = [{
  icon: "heart",
  t: "Aucune expérience requise",
  d: "Un briefing avant la course et un ou une responsable à chaque poste : vous n'êtes jamais seul(e)."
}, {
  icon: "calendar",
  t: "Vous choisissez",
  d: "Samedi, dimanche ou les deux : indiquez vos disponibilités et les missions qui vous tentent le plus."
}, {
  icon: "phone",
  t: "Tout sur votre téléphone",
  d: "Votre fiche bénévole : horaires, point de rendez-vous, itinéraire et contact de votre responsable."
}];
function Benevoles() {
  return React.createElement("section", {
    className: "section cream-2",
    id: "benevoles"
  }, React.createElement("div", {
    className: "wrap"
  }, React.createElement("div", {
    className: "section-head center"
  }, React.createElement("div", {
    className: "eyebrow center",
    style: {
      justifyContent: "center"
    }
  }, "Rejoignez l'\xE9quipe"), React.createElement("h2", {
    className: "display"
  }, "Devenez b\xE9n\xE9vole"), React.createElement("p", {
    className: "lead"
  }, "Derri\xE8re chaque coureur, il y a des b\xE9n\xE9voles qui balisent, ravitaillent, s\xE9curisent et encouragent. Pour cette premi\xE8re \xE9dition, nous cherchons ", React.createElement("strong", null, "65 b\xE9n\xE9voles"), " : une matin\xE9e au grand air, une \xE9quipe soud\xE9e et la Montagne de Reims en toile de fond.")), React.createElement(Reveal, {
    className: "bnv-grid"
  }, MISSIONS_BENEVOLES.map(m => React.createElement("div", {
    className: "bnv-card",
    key: m.name
  }, React.createElement("span", {
    className: "bnv-icon"
  }, React.createElement(Icon, {
    n: m.icon,
    s: 22
  })), React.createElement("h3", {
    className: "bnv-name"
  }, m.name), React.createElement("p", {
    className: "bnv-desc"
  }, m.desc), React.createElement("div", {
    className: "bnv-when"
  }, React.createElement(Icon, {
    n: "clock",
    s: 15
  }), " ", m.when), m.note && React.createElement("div", {
    className: "bnv-note"
  }, m.note)))), React.createElement(Reveal, {
    className: "bnv-atouts",
    d: 1
  }, ATOUTS_BENEVOLES.map(a => React.createElement("div", {
    className: "bnv-atout",
    key: a.t
  }, React.createElement("span", {
    className: "bnv-atout-icon"
  }, React.createElement(Icon, {
    n: a.icon,
    s: 20
  })), React.createElement("div", null, React.createElement("strong", null, a.t), React.createElement("p", null, a.d))))), React.createElement("div", {
    className: "bnv-cta"
  }, React.createElement("p", {
    className: "display"
  }, "On compte sur vous\xA0?"), React.createElement("a", Object.assign({
    className: "btn btn-primary"
  }, volunteerLink("section")), "Je deviens b\xE9n\xE9vole ", React.createElement(Icon, {
    n: "arrow",
    s: 18
  })), React.createElement("p", {
    className: "bnv-small"
  }, "Inscription en 3 minutes \xB7 Samedi 3 et dimanche 4 avril 2027 \xB7 Une question\xA0? ", React.createElement("a", {
    href: "mailto:marne.outdoor.experiences@gmail.com"
  }, "marne.outdoor.experiences@gmail.com")))));
}

function Faq() {
  const [open, setOpen] = useState(0);
  return /*#__PURE__*/React.createElement("section", {
    className: "section",
    id: "faq"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      maxWidth: 820
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow center",
    style: {
      justifyContent: "center"
    }
  }, "Questions fr\xE9quentes"), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, "Tout savoir avant le d\xE9part")), /*#__PURE__*/React.createElement(Reveal, {
    className: "faq-list"
  }, FAQ.map((item, i) => /*#__PURE__*/React.createElement(FaqItem, {
    key: i,
    item: item,
    open: open === i,
    onToggle: () => setOpen(open === i ? -1 : i)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "faq-cta"
  }, /*#__PURE__*/React.createElement("p", {
    className: "display"
  }, "Pr\xEAt \xE0 prendre le d\xE9part\xA0?"), /*#__PURE__*/React.createElement("a", _extends({
    className: "btn btn-primary"
  }, reg("faq")), "Je m'inscris"))));
}

/* ---------- Trail de Blancs-Coteaux (même organisateur) ----------
   Faits repris du site officiel traildeblancs-coteaux.fr : à tenir à jour avec lui. */
const TBC_URL = "https://www.traildeblancs-coteaux.fr/?utm_source=traildechaumuzy.fr&utm_medium=site&utm_campaign=blancs-coteaux-2027&utm_content=section";
function BlancsCoteaux() {
  const chips = [["calendar", "Dimanche 7 mars 2027"], ["pin", "Vertus (51) - C\xF4te des Blancs"], ["trend", "21 km - D+ 340 m"], ["users", "500 dossards"]];
  return /*#__PURE__*/React.createElement("section", {
    className: "section dark tbc",
    id: "blancs-coteaux"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap tbc-grid"
  }, /*#__PURE__*/React.createElement(Reveal, {
    className: "tbc-photo"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/photo-blancs-coteaux-vertus.webp",
    alt: "\xC9glise Saint-Martin et lavoir de Vertus, village de d\xE9part du Trail de Blancs-Coteaux",
    width: "780",
    height: "520",
    loading: "lazy",
    decoding: "async"
  })), /*#__PURE__*/React.createElement(Reveal, {
    className: "tbc-text",
    d: 1
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Du m\xEAme organisateur"), /*#__PURE__*/React.createElement("img", {
    className: "tbc-logo",
    src: "assets/logo-trail-blancs-coteaux-white.webp",
    alt: "Trail de Blancs-Coteaux",
    width: "303",
    height: "180",
    loading: "lazy"
  }), /*#__PURE__*/React.createElement("h2", {
    className: "display tbc-title"
  }, "Un mois avant Chaumuzy,", /*#__PURE__*/React.createElement("br", null), "cap sur la C\xF4te des Blancs"), /*#__PURE__*/React.createElement("p", {
    className: "lead tbc-lead"
  }, "Le Trail de Blancs-Coteaux traverse la C\xF4te des Blancs, entre coteaux de chardonnay et villages vignerons, au d\xE9part de Vertus. Un parcours. Un terroir d'exception. Une seule aventure."), /*#__PURE__*/React.createElement("div", {
    className: "tbc-chips"
  }, chips.map(([ic, t]) => /*#__PURE__*/React.createElement("span", {
    className: "chip",
    key: t
  }, /*#__PURE__*/React.createElement(Icon, {
    n: ic,
    s: 15
  }), " ", t))), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gold tbc-cta",
    href: TBC_URL,
    target: "_blank",
    rel: "noopener",
    "data-cta": "blancs-coteaux"
  }, "D\xE9couvrir le Trail de Blancs\u2011Coteaux ", /*#__PURE__*/React.createElement(Icon, {
    n: "arrow",
    s: 16
  })))));
}

/* ---------- footer ---------- */
function ShareRow() {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href.split("#")[0] : "https://www.traildechaumuzy.fr/";
  const text = "Trail de Chaumuzy 2027 - un trail nature au cœur du vignoble champenois, le dimanche 4 avril 2027.";
  const share = kind => {
    let link = "";
    if (kind === "whatsapp") link = "https://wa.me/?text=" + encodeURIComponent(text + " " + url);else if (kind === "facebook") link = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);
    if (link) window.open(link, "_blank", "noopener,width=640,height=560");
  };
  const nativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Trail de Chaumuzy 2027",
        text,
        url
      }).catch(() => {});
    }
  };
  const copy = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      const t = document.createElement("textarea");
      t.value = url;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(t);
      done();
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "share-row"
  }, /*#__PURE__*/React.createElement("button", {
    className: "share-label",
    onClick: nativeShare,
    "aria-label": "Partager le site"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "share",
    s: 17
  }), " Partager"), /*#__PURE__*/React.createElement("div", {
    className: "share-btns"
  }, /*#__PURE__*/React.createElement("button", {
    className: "share-btn",
    onClick: () => share("whatsapp")
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "whatsapp",
    s: 17
  }), " WhatsApp"), /*#__PURE__*/React.createElement("button", {
    className: "share-btn",
    onClick: () => share("facebook")
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "facebook",
    s: 17
  }), " Facebook"), /*#__PURE__*/React.createElement("button", {
    className: "share-btn" + (copied ? " is-copied" : ""),
    onClick: copy
  }, /*#__PURE__*/React.createElement(Icon, {
    n: copied ? "check" : "link",
    s: 16
  }), " ", copied ? "Lien copié" : "Copier le lien")));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-top"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 320,
      fontSize: 15,
      margin: 0,
      color: "var(--gold)"
    },
    "data-comment-anchor": "27087cbcc0-p-756-13"
  }, "Trail de Chaumuzy - 1", /*#__PURE__*/React.createElement("sup", null, "re"), " \xE9dition."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "footer-org"
  }, "Organis\xE9 par"), /*#__PURE__*/React.createElement("img", {
    src: "assets/logo-marne-white.webp",
    alt: "Marne Outdoor Exp\xE9riences",
    style: {
      height: 46,
      width: "auto"
    }
  })), /*#__PURE__*/React.createElement(SocialLinks, {
    cls: "footer-social"
  })), /*#__PURE__*/React.createElement("div", {
    className: "footer-cols"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-col"
  }, /*#__PURE__*/React.createElement("h5", null, "Course"), NAV.map(n => /*#__PURE__*/React.createElement("a", {
    key: n.id,
    href: "#" + n.id
  }, n.l))), /*#__PURE__*/React.createElement("div", {
    className: "footer-col"
  }, /*#__PURE__*/React.createElement("h5", null, "Contact"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:marne.outdoor.experiences@gmail.com"
  }, "marne.outdoor.experiences@gmail.com"), /*#__PURE__*/React.createElement("a", reg("footer"), "S'inscrire"), /*#__PURE__*/React.createElement("a", {
    href: MEET_B2B,
    target: "_blank",
    rel: "noopener"
  }, "Devenir partenaire")), /*#__PURE__*/React.createElement("div", {
    className: "footer-col"
  }, /*#__PURE__*/React.createElement("h5", null, "Infos"), /*#__PURE__*/React.createElement("p", null, "Dimanche 4 avril 2027"), /*#__PURE__*/React.createElement("p", null, "D\xE9parts 9h30 et 10h30 - Chaumuzy (51)"), /*#__PURE__*/React.createElement("a", {
    href: "mentions-legales.html"
  }, "Mentions l\xE9gales"), /*#__PURE__*/React.createElement("a", {
    href: "confidentialite.html"
  }, "Confidentialit\xE9 (RGPD)"), /*#__PURE__*/React.createElement("a", {
    href: "#blancs-coteaux"
  }, "Trail de Blancs-Coteaux")))), /*#__PURE__*/React.createElement(ShareRow, null), /*#__PURE__*/React.createElement("div", {
    className: "footer-bottom"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Marne Outdoor Exp\xE9riences - Tous droits r\xE9serv\xE9s"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7
    }
  }, "Organis\xE9 avec ", /*#__PURE__*/React.createElement(Icon, {
    n: "heart",
    s: 15,
    style: {
      color: "var(--accent)"
    }
  }), " en Champagne"))));
}

/* shared: robust scroll position (works whether window, <html> or <body> scrolls) */
function scrollTopOf() {
  return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
}

/* ---------- sticky CTA ---------- */
function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollTopOf() > window.innerHeight * 1.1);
    on();
    window.addEventListener("scroll", on, {
      passive: true,
      capture: true
    });
    document.addEventListener("scroll", on, {
      passive: true,
      capture: true
    });
    return () => {
      window.removeEventListener("scroll", on, {
        capture: true
      });
      document.removeEventListener("scroll", on, {
        capture: true
      });
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "sticky-cta" + (show ? " show" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "inner",
    "data-comment-anchor": "f4fe7848e4-div-810-7"
  }, /*#__PURE__*/React.createElement(Logo, {
    h: 38,
    style: {
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "txt"
  }, /*#__PURE__*/React.createElement("b", null, "Trail de Chaumuzy"), /*#__PURE__*/React.createElement("span", null, "Dimanche 4 avril 2027 - Inscriptions ouvertes")), /*#__PURE__*/React.createElement("a", {
    className: "btn btn-gold sp",
    href: "#programme"
  }, "Programme"), /*#__PURE__*/React.createElement("a", _extends({
    className: "btn btn-primary"
  }, reg("barre-mobile")), "S'inscrire")));
}
Object.assign(window, {
  BlancsCoteaux,
  Nav,
  Hero,
  Territoire,
  Oeno,
  Parcours,
  Programme,
  Inscriptions,
  Partenaires,
  Faq,
  Footer,
  StickyCTA
});