---
mot: INTROUVABLE
titre: 404 Not Found
niveau: 1
voir_aussi: [STATUT, REPONSE, URL]
docs:
  - titre: MDN – 404 Not Found
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/404
defis:
  - affirmation: "Un 404 veut dire que le serveur est en panne."
    reponse: faux
    explication: "Le serveur va bien : c'est l'adresse qui ne mène à rien."
    phrase: "Un 404 dit que rien ne correspond à l'adresse ; le serveur va bien."
  - affirmation: "Une API peut répondre 404 pour un identifiant qui n'existe pas."
    reponse: vrai
    explication: "`GET /livres/999`."
    phrase: "Une API peut répondre 404 pour un identifiant qui n'existe pas."
---

## Définition

Le code **404 Not Found** dit que le serveur fonctionne mais que **rien ne correspond à l'adresse** demandée : page supprimée, faute de frappe, identifiant inconnu.

## Analogie

Sonner à une adresse où personne n'habite : la rue existe, la maison non.

## En pratique

```http
GET /livres/999 HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 404 Not Found
Content-Type: application/json

{"erreur": "aucun livre avec l'identifiant 999"}
```

## Pièges courants

- Répondre 200 avec une page « introuvable » : les outils croient que tout va bien.
- Renvoyer 404 pour tout, même quand le vrai problème est un droit manquant.

## À retenir

- Un 404 dit que rien ne correspond à l'adresse ; le serveur va bien.
- Une API peut répondre 404 pour un identifiant qui n'existe pas.
