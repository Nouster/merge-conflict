---
mot: "PREFIX"
titre: "Préfixe"
niveau: 2
voir_aussi: [SUFFIX, PATTERN]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Vendor_prefix
defis:
  - reponse: vrai
    affirmation: "Le préfixe https:// indique le protocole d'une URL."
    explication: "Le préfixe https:// indique le protocole ; un préfixe CSS signale un moteur."
    phrase: "Le préfixe https:// indique le protocole d'une URL."
  - reponse: faux
    affirmation: "Un préfixe comme -webkit- garantit qu'une propriété est standard."
    explication: "Un préfixe vendeur signale une propriété non standard, pas une norme."
    phrase: "Ne pas confondre préfixe vendeur et standard : -webkit- signale un moteur, pas une norme."
---

## Définition

Un **préfixe** est la partie initiale d'une chaîne, comme `https://` au début d'une URL ou `-webkit-` devant une propriété CSS. En CSS, le préfixe vendeur signale une fonctionnalité non standard.

## Analogie

C'est l'en-tête d'une lettre : il annonce la nature du message avant le contenu.

## En pratique

```text
-webkit-transform: scale(1.1);
transform: scale(1.1);
```

## Pièges courants

- Ne pas confondre préfixe vendeur et standard : -webkit- signale un moteur, pas une norme.
- Un préfixe vendeur peut devenir inutile quand la propriété est standardisée, il faut alors le retirer.

## À retenir

- Un préfixe vendeur signale une fonctionnalité non standard.
- Le préfixe https:// indique le protocole d'une URL.
