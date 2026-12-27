---
mot: "CNAME"
titre: "Enregistrement CNAME"
niveau: 3
voir_aussi: [REDIRECT, OWNER]
docs:
  - titre: "Documentation GitHub – Enregistrement CNAME"
    url: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages
defis:
  - affirmation: "Un CNAME contient une adresse IP."
    reponse: faux
    explication: "Il contient un nom."
    phrase: "Poser un CNAME sur le domaine racine."
  - affirmation: "La propagation prend du temps."
    reponse: vrai
    explication: "Il vise un nom, pas une adresse IP."
    phrase: "Il vise un nom, pas une adresse IP."
---

## Définition

Un **CNAME** fait pointer un nom de domaine **vers un autre nom**.

## Analogie

Un renvoi « voir à » dans un annuaire.

## En pratique

```bash
dig www.exemple.com CNAME
```

## Pièges courants

- Poser un CNAME sur le domaine racine.
- Oublier d'activer HTTPS.

## À retenir

- Il vise un nom, pas une adresse IP.
- Pages garde le domaine dans un fichier.
