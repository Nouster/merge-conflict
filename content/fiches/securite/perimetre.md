---
mot: PERIMETRE
titre: Périmètre d'analyse
niveau: 3
voir_aussi: [SURFACE, ACTIF, CLOISONNER]
docs:
  - titre: OWASP – Threat Modeling Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
defis:
  - affirmation: "Une analyse de menaces couvre forcément tout le système d'information."
    reponse: faux
    explication: "On fixe un périmètre."
    phrase: "On fixe et on écrit le périmètre de l'analyse."
  - affirmation: "Ce qui est hors périmètre doit être écrit noir sur blanc."
    reponse: vrai
    explication: "Pour ne pas le croire couvert."
    phrase: "Ce qui est hors périmètre doit être écrit."
---

## Définition

Le **périmètre** fixe ce que l'analyse couvre : quelle application, quels flux, quels utilisateurs, quelles dépendances. On écrit aussi ce qui est **hors** périmètre, pour ne pas le croire protégé. Le mot désigne aussi l'ancienne défense « de périmètre » (un pare-feu autour du réseau), insuffisante quand tout est dans le cloud.

## Analogie

Délimiter la zone d'une fouille archéologique avant de creuser.

## En pratique

```yaml
perimetre:
  inclus: [appli mobile, API paiement, base commandes]
  exclus: [site vitrine, outil RH]   # couverts par une autre analyse
```

## Pièges courants

- Laisser le périmètre implicite.
- Croire qu'un pare-feu autour du réseau suffit comme seule défense.

## À retenir

- On fixe et on écrit le périmètre de l'analyse.
- Ce qui est hors périmètre doit être écrit.
