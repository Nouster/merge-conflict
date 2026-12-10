---
mot: ADRESSE
titre: Adresse d'une ressource
niveau: 1
voir_aussi: [URL, DNS, PROTOCOLE]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "Deux adresses différentes mènent forcément à deux pages différentes."
    reponse: faux
    explication: "Une redirection peut les réunir."
    phrase: "Oublier qu'une redirection peut envoyer deux adresses vers la même page."
  - affirmation: "Une adresse web désigne une ressource, pas forcément un fichier."
    reponse: vrai
    explication: "Le serveur peut la fabriquer à la demande."
    phrase: "Une adresse web désigne une ressource, pas forcément un fichier."
---

## Définition

Sur le Web, chaque ressource (page, image, donnée) a une **adresse** : son URL. Elle dit au navigateur **à quel serveur** parler et **quoi** lui demander. La ressource n'est pas forcément un fichier : le serveur peut la fabriquer à la demande.

## Analogie

L'adresse postale d'une maison : ville, rue, numéro.

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: exemple.fr
```

## Pièges courants

- Croire qu'une adresse correspond toujours à un fichier sur le disque du serveur.
- Oublier qu'une redirection peut envoyer deux adresses vers la même page.

## À retenir

- Une adresse web désigne une ressource, pas forcément un fichier.
- Elle dit à quel serveur parler et quoi lui demander.
