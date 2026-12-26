---
mot: ADDRESS
titre: ADDRESS
niveau: 1
voir_aussi: [SCHEME, AUTHORITY]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "Une adresse web désigne une ressource, pas un serveur seul."
    reponse: vrai
    explication: "L'URL vise une ressource précise, pas seulement l'hôte."
    phrase: "Une adresse web désigne une ressource, pas un serveur seul."
  - affirmation: "Une adresse IP est une URL complète."
    reponse: faux
    explication: "Une IP ne donne qu'un hôte ; l'URL ajoute schéma, chemin et parfois requête."
    phrase: "Confondre adresse IP et adresse web : `203.0.113.10` n'est pas une URL, mais seulement un hôte."
---

## Définition

Une **adresse** web est une URL : elle combine schéma, hôte, chemin et parfois requête, et désigne une ressource précise.

## Analogie

L'adresse postale : pays, ville, rue, numéro et étage.

## En pratique

```text
https://exemple.fr/produits?id=3
https://exemple.fr:443/produits?id=3
```

## Pièges courants

- Confondre adresse IP et adresse web : `203.0.113.10` n'est pas une URL, mais seulement un hôte.
- Oublier le schéma dans une adresse copiée : sans `https:`, l'outil peut deviner un chemin relatif.

## À retenir

- Une adresse web désigne une ressource, pas un serveur seul.
- Une adresse web est une URL complète, ou presque.
