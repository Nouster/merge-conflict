---
mot: URL
titre: "URL"
niveau: 1
voir_aussi: [DOMAIN, LINK, HTTPS]
docs:
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "`banque.fr.arnaque.com` appartient à banque.fr."
    reponse: faux
    explication: "Le domaine réel est arnaque.com."
    phrase: "Le propriétaire d'un site se lit à la fin du nom d'hôte, avant le premier « / »."
  - affirmation: "Les paramètres d'une URL peuvent apparaître dans les journaux."
    reponse: vrai
    explication: "D'où l'interdiction d'y placer un secret."
    phrase: "Une URL ne doit pas contenir de secret."
---

## Définition

Une **URL** est **l'adresse complète d'une ressource** : protocole, nom de domaine, chemin. La lire avant de saisir un secret permet de repérer un faux site.

## Analogie

Une adresse postale : un seul chiffre faux et on arrive ailleurs.

## En pratique

```http
GET /connexion?retour=%2Fcompte HTTP/1.1
Host: www.exemple.fr
```

## Pièges courants

- Lire le début de l'adresse sans chercher le vrai nom de domaine.
- Mettre un mot de passe ou un jeton dans les paramètres : ils finissent dans les journaux.

## À retenir

- Le propriétaire d'un site se lit à la fin du nom d'hôte, avant le premier « / ».
- Une URL ne doit pas contenir de secret.
