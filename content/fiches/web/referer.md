---
mot: REFERER
titre: En-tête Referer
niveau: 2
voir_aussi: [ENTETE, LIEN, NAVIGATEUR]
docs:
  - titre: MDN – Referer
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Referer
defis:
  - affirmation: "`Referer` est une faute de frappe corrigée depuis dans HTTP."
    reponse: faux
    explication: "La faute est restée dans la norme."
    phrase: "Le nom garde sa faute historique : `Referer`."
  - affirmation: "Le Referer peut révéler des données de l'adresse précédente."
    reponse: vrai
    explication: "D'où la `Referrer-Policy`."
    phrase: "Le Referer peut révéler des données de la page précédente."
---

## Définition

**Referer** donne l'adresse de la **page d'origine** d'une requête : celle où l'on a cliqué sur le lien. Il peut révéler des informations, donc `Referrer-Policy` limite ce qui est envoyé. Le nom garde une **faute d'orthographe** historique (un seul r).

## Analogie

« C'est Paul qui m'envoie » : on dit d'où l'on vient.

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: exemple.fr
Referer: https://moteur.exemple/recherche?q=dune
```

## Pièges courants

- Mettre un jeton secret dans une URL : il fuit par le Referer.
- Écrire `Referrer` dans l'en-tête de requête : le nom officiel n'a qu'un r au milieu.

## À retenir

- Le Referer peut révéler des données de la page précédente.
- Le nom garde sa faute historique : `Referer`.
