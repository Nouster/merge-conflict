---
mot: DEDUP
titre: "Déduplication des messages"
niveau: 3
voir_aussi: [ACK, POISON]
docs:
  - titre: "MDN – Glossaire idempotent"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Idempotent
defis:
  - affirmation: "La plupart des brokers livrent au moins une fois, donc des doublons sont possibles."
    reponse: vrai
    explication: "Une réémission après un délai sans ACK produit un doublon."
    phrase: "Croire que la livraison unique est garantie : la plupart des brokers livrent au moins une fois."
  - affirmation: "Un consommateur n'a jamais besoin de déduplication si le réseau est fiable."
    reponse: faux
    explication: "Même sur un réseau fiable, les réémissions restent possibles."
    phrase: "Garder chaque identifiant en mémoire sans limite, ce qui fait grandir la mémoire indéfiniment."
---

## Définition

La **déduplication** consiste à ignorer un message ou un événement déjà traité, en retenant son identifiant. Elle rend un traitement sûr malgré les réémissions du réseau ou du broker.

## Analogie

Le tampon « déjà payé » sur une facture : le second exemplaire reçu n'est pas réglé une seconde fois.

## En pratique

```javascript
const vus = new Set();
function traiter(evt) {
  if (vus.has(evt.id)) return;
  vus.add(evt.id);
}
```

## Pièges courants

- Croire que la livraison unique est garantie : la plupart des brokers livrent au moins une fois.
- Garder chaque identifiant en mémoire sans limite, ce qui fait grandir la mémoire indéfiniment.

## À retenir

- Un message peut arriver deux fois ; le consommateur doit le prévoir.
- L'identifiant unique sert à reconnaître un doublon.
