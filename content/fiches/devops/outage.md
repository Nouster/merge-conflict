---
mot: OUTAGE
titre: "Panne"
niveau: 1
voir_aussi: [DOMAIN, LOCAL, REVERT]
docs:
  - titre: "Google SRE – Panne"
    url: https://sre.google/sre-book/managing-incidents/
defis:
  - affirmation: "Pendant une panne, on rétablit avant d'analyser."
    reponse: vrai
    explication: "On rétablit d'abord, on analyse ensuite."
    phrase: "Service indisponible."
  - affirmation: "Chercher le responsable est la première chose à faire en panne."
    reponse: faux
    explication: "Sans communication, les utilisateurs inondent le support."
    phrase: "Chercher un coupable pendant la panne ralentit le retour du service."
---

## Définition

Un **outage** est une interruption du service pour les utilisateurs. On rétablit d'abord, on analyse ensuite.

## Analogie

La coupure de courant d'un quartier.

## En pratique

```bash
curl -sf https://example.com/health || echo "panne"
```

## Pièges courants

- Chercher un coupable pendant la panne ralentit le retour du service.
- Sans communication, les utilisateurs inondent le support.

## À retenir

- Service indisponible.
- Rétablir d'abord.
