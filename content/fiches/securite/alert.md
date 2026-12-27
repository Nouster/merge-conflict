---
mot: ALERT
titre: "Alerte"
niveau: 3
voir_aussi: [SIEM, TRIAGE, LOGS, EDR]
docs:
  - titre: "OWASP – Logging"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
defis:
  - affirmation: "Plus il y a d'alertes, mieux on est protégé."
    reponse: faux
    explication: "Trop d'alertes noient les vraies."
    phrase: "Une alerte doit être utile et actionnable."
  - affirmation: "Une alerte doit indiquer une action à mener."
    reponse: vrai
    explication: "Sinon l'équipe finit par l'ignorer."
    phrase: "Une bonne alerte appelle une action."
---

## Définition

Une **alerte** est un **signal envoyé à une personne** quand une règle détecte un événement anormal. Elle doit être **précise et actionnable**. En test de XSS, `alert()` sert aussi à prouver qu'un script injecté s'exécute.

## Analogie

Le détecteur de fumée : utile s'il sonne pour un feu, inutile s'il hurle à chaque tartine grillée.

## En pratique

```yaml
groups:
  - name: securite
    rules:
      - alert: TropDEchecsDeConnexion   # nom de l'alerte
        expr: rate(login_failures_total[5m]) > 5
        for: 2m
        labels: { severity: critical }
```

## Pièges courants

- Alerter sur tout, jusqu'à ce que plus personne ne regarde.
- Oublier de dire qui traite l'alerte et comment.

## À retenir

- Une alerte doit être utile et actionnable.
- Une bonne alerte appelle une action.
- Alerte = signal qui demande une action.
