---
mot: LOGS
titre: "Logs (journaux)"
niveau: 3
voir_aussi: [SIEM, AUDIT, FORENSICS, ALERT]
docs:
  - titre: "OWASP – Logging"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
defis:
  - affirmation: "On peut journaliser les mots de passe pour déboguer."
    reponse: faux
    explication: "Ils fuiraient avec les journaux."
    phrase: "Jamais de secret dans les logs."
  - affirmation: "Les journaux aident à reconstituer une attaque."
    reponse: vrai
    explication: "Ils gardent la trace des événements."
    phrase: "Les logs racontent ce qui s'est passé."
---

## Définition

Les **logs** sont les **enregistrements horodatés des événements** d'un système. Ils permettent de **détecter** une attaque et de la **reconstituer**.

## Analogie

Le carnet de bord d'un navire : après l'incident, on relit ce qui s'est passé heure par heure.

## En pratique

```bash
journalctl -u ssh --since "1 hour ago"
grep "Failed password" /var/log/auth.log | tail -n 5
```

## Pièges courants

- Garder les journaux uniquement sur la machine attaquée.
- Écrire l'entrée de l'utilisateur sans neutraliser les retours à la ligne.

## À retenir

- Jamais de secret dans les logs.
- Les logs racontent ce qui s'est passé.
- Horodatés, centralisés, sans secrets.
