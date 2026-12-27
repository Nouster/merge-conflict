---
mot: REVIEW
titre: "Revue de code"
niveau: 1
voir_aussi: [SCRUM, WASTE, DEVOPS]
docs:
  - titre: "GitHub Docs – Revue de code"
    url: https://docs.github.com/en/pull-requests
defis:
  - affirmation: "Une petite pull request se relit mieux."
    reponse: vrai
    explication: "Elle trouve des défauts et diffuse le savoir."
    phrase: "Relecture avant fusion."
  - affirmation: "La revue de code rend les tests inutiles."
    reponse: faux
    explication: "Une demande énorme est approuvée sans être lue."
    phrase: "La revue ne remplace pas les tests : un humain ne rejoue pas tout."
---

## Définition

La **revue** fait relire un changement avant fusion. Elle trouve des défauts et diffuse le savoir.

## Analogie

Une seconde paire d'yeux avant l'impression.

## En pratique

```bash
gh pr review 42 --approve
```

## Pièges courants

- La revue ne remplace pas les tests : un humain ne rejoue pas tout.
- Une demande énorme est approuvée sans être lue.

## À retenir

- Relecture avant fusion.
- Petite, elle est efficace.
