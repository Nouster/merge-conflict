---
mot: STDERR
titre: "Sortie d'erreur"
niveau: 2
voir_aussi: [MASKED, ENDPOINT, STATEFUL]
docs:
  - titre: "Manuel GNU – Sortie d'erreur"
    url: https://www.gnu.org/software/bash/manual/
defis:
  - affirmation: "Les erreurs ont leur propre flux."
    reponse: vrai
    explication: "**stderr** est le flux des messages d'erreur, séparé de la sortie normale."
    phrase: "Flux d'erreurs."
  - affirmation: "`>` seul redirige aussi les erreurs."
    reponse: faux
    explication: "Certains programmes y écrivent aussi de simples informations."
    phrase: "Rediriger la seule sortie standard laisse les erreurs à l'écran."
---

## Définition

**stderr** est le flux des messages d'erreur, séparé de la sortie normale.

## Analogie

Une ligne réservée aux alarmes.

## En pratique

```bash
echo "échec" >&2
npm test 2> erreurs.log
```

## Pièges courants

- Rediriger la seule sortie standard laisse les erreurs à l'écran.
- Certains programmes y écrivent aussi de simples informations.

## À retenir

- Flux d'erreurs.
- Numéro 2.
