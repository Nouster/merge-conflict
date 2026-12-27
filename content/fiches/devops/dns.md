---
mot: DNS
titre: "DNS"
niveau: 1
voir_aussi: [FTP, OUTAGE, REVERT]
docs:
  - titre: "MDN – DNS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
defis:
  - affirmation: "Une réponse DNS peut rester un moment en cache."
    reponse: vrai
    explication: "Les réponses sont gardées en cache un moment."
    phrase: "Nom vers adresse."
  - affirmation: "Un changement DNS est visible partout à la seconde."
    reponse: faux
    explication: "Une durée de cache longue ralentit un retour arrière."
    phrase: "Un changement DNS n'est pas immédiat : les caches gardent l'ancienne réponse."
---

## Définition

Le **DNS** traduit un nom comme `example.com` en adresse IP. Les réponses sont gardées en cache un moment.

## Analogie

L'annuaire qui donne le numéro à partir du nom.

## En pratique

```bash
dig +short example.com   # affiche l'adresse
```

## Pièges courants

- Un changement DNS n'est pas immédiat : les caches gardent l'ancienne réponse.
- Une durée de cache longue ralentit un retour arrière.

## À retenir

- Nom vers adresse.
- Les caches ont une durée de vie.
