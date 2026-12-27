---
mot: DAC
titre: DAC (Discretionary Access Control)
niveau: 2
voir_aussi: [MAC, OWNER, ACL]
docs:
  - titre: OWASP – Authorization
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Avec DAC, seul l'administrateur peut partager un fichier."
    reponse: faux
    explication: "Le propriétaire le peut lui-même."
    phrase: "DAC laisse le propriétaire décider."
  - affirmation: "Les permissions Unix classiques relèvent du DAC."
    reponse: vrai
    explication: "Le propriétaire les change avec chmod."
    phrase: "chmod illustre le contrôle discrétionnaire."
---

## Définition

Le **contrôle d'accès discrétionnaire** (DAC) laisse **le propriétaire d'un objet décider** qui peut y accéder. Souple, il dépend de la prudence de chacun.

## Analogie

Tu prêtes les clés de ton appartement à qui tu veux : personne ne valide ton choix.

## En pratique

```bash
chmod 640 notes.txt      # propriétaire : rw, groupe : r
chown alice notes.txt    # demande des privilèges
```

## Pièges courants

- `chmod 777` pour régler un problème de droits.
- Oublier qu'un programme lancé par toi agit avec tes droits.

## À retenir

- DAC laisse le propriétaire décider.
- chmod illustre le contrôle discrétionnaire.
- DAC : le propriétaire décide.
- MAC : le système impose.
