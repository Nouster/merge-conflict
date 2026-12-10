---
mot: LONGPOLLING
titre: Long polling
niveau: 3
voir_aussi: [POLLING, SSE, TIMEOUT]
docs:
  - titre: "Wikipedia – Push technology : long polling"
    url: https://en.wikipedia.org/wiki/Push_technology#Long_polling
defis:
  - affirmation: "En long polling, le serveur répond tout de suite même sans nouveauté."
    reponse: faux
    explication: "Il garde la requête ouverte."
    phrase: "En long polling, le serveur garde la requête ouverte jusqu'à du nouveau."
  - affirmation: "Après chaque réponse, le client relance aussitôt une requête."
    reponse: vrai
    explication: "Pour rester à l'écoute."
    phrase: "Le client relance une requête dès qu'il reçoit la réponse."
---

## Définition

En **long polling**, le client envoie une requête et le serveur la **garde ouverte** jusqu'à ce qu'il y ait du nouveau (ou un délai maximal). Dès la réponse reçue, le client en **relance** une. Le retard est faible, avec des requêtes HTTP ordinaires.

## Analogie

Rester au guichet jusqu'à ce que le dossier soit prêt, au lieu de repasser toutes les heures.

## En pratique

```javascript
async function ecouter() {
  const rep = await fetch("/messages?depuis=42");
  console.log(await rep.json());
  ecouter();   // relancer aussitôt
}
ecouter();
```

## Pièges courants

- Oublier le délai maximal : un proxy coupe la requête au bout de 60 secondes.
- Relancer sans pause après une erreur, en boucle serrée.

## À retenir

- En long polling, le serveur garde la requête ouverte jusqu'à du nouveau.
- Le client relance une requête dès qu'il reçoit la réponse.
