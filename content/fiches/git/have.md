---
mot: "HAVE"
titre: "Négociation « have »"
niveau: 3
voir_aussi: [WANT, HANDSHAKE]
docs:
  - titre: "Documentation Git – Négociation « have »"
    url: https://git-scm.com/docs/protocol-common
defis:
  - affirmation: "`have` demande un objet au serveur."
    reponse: faux
    explication: "C'est `want` qui demande."
    phrase: "Croire qu'un fetch retélécharge tout."
  - affirmation: "Un clone neuf n'annonce rien."
    reponse: vrai
    explication: "Le serveur n'envoie que le manque."
    phrase: "Le serveur n'envoie que le manque."
---

## Définition

**`have`** est la ligne par laquelle le client **annonce les commits qu'il a déjà**.

## Analogie

Montrer sa collection avant d'acheter les numéros manquants.

## En pratique

```bash
GIT_TRACE_PACKET=1 git fetch
```

## Pièges courants

- Croire qu'un fetch retélécharge tout.
- Lire la trace sans filtrer.

## À retenir

- Le serveur n'envoie que le manque.
- La négociation précède le paquet.
