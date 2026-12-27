---
mot: FATIGUE
titre: "Fatigue d'alerte"
niveau: 3
voir_aussi: [ACK, PAGER, DRILL]
docs:
  - titre: "Google SRE – Fatigue d'alerte"
    url: https://sre.google/sre-book/being-on-call/
defis:
  - affirmation: "Trop d'alertes inutiles les font ignorer."
    reponse: vrai
    explication: "La **fatigue d'alerte** vient d'un flot d'alertes inutiles : on finit par les ignorer."
    phrase: "Trop d'alertes."
  - affirmation: "Plus d'alertes, plus de sécurité."
    reponse: faux
    explication: "Une alerte sans action doit disparaître."
    phrase: "Ajouter des alertes n'ajoute pas de sécurité."
---

## Définition

La **fatigue d'alerte** vient d'un flot d'alertes inutiles : on finit par les ignorer.

## Analogie

L'alarme de voiture qui sonne pour rien.

## En pratique

```yaml
for: 10m   # évite de sonner sur un pic bref
```

## Pièges courants

- Ajouter des alertes n'ajoute pas de sécurité.
- Une alerte sans action doit disparaître.

## À retenir

- Trop d'alertes.
- Garder l'utile.
