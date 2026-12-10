---
mot: SLASH
titre: Slash du chemin
niveau: 2
voir_aussi: [SEGMENT, URL, CONVENTION]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "`/livres` et `/livres/` sont toujours la même adresse."
    reponse: faux
    explication: "Pour le serveur, ce sont deux chemins."
    phrase: "`/livres` et `/livres/` sont deux chemins pour le serveur."
  - affirmation: "Chaque `/` ouvre un nouveau segment du chemin."
    reponse: vrai
    explication: "Du plus large au plus précis."
    phrase: "Chaque `/` ouvre un segment, du plus large au plus précis."
---

## Définition

Le **slash** `/` sépare les segments d'un chemin, du plus **large** au plus **précis** : `/clients/7/commandes`. Un slash final (`/livres/`) donne un chemin différent pour le serveur : une API choisit une forme et s'y tient.

## Analogie

Les étages d'une adresse : bâtiment / étage / porte.

## En pratique

```http
GET /clients/7/commandes HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Accepter `/livres` et `/livres/` avec des réponses différentes.
- Imbriquer les slashs sur six niveaux au lieu d'utiliser des filtres.

## À retenir

- Chaque `/` ouvre un segment, du plus large au plus précis.
- `/livres` et `/livres/` sont deux chemins pour le serveur.
