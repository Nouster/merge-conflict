---
mot: PREPROD
titre: Préproduction
niveau: 1
voir_aussi: [PRODUCTION, RECETTE, DEPLOIEMENT]
docs:
  - titre: Google SRE Workbook – Configuration Design
    url: https://sre.google/workbook/configuration-design/
defis:
  - affirmation: "La préprod peut tourner une autre version de la base que la prod."
    reponse: faux
    explication: "Plus elle ressemble à la prod, moins on a de surprises."
    phrase: "Plus elle ressemble à la prod, moins on a de surprises."
  - affirmation: "On y répète aussi le geste de mise en ligne lui-même."
    reponse: vrai
    explication: "Le script de déploiement est testé avant le vrai."
    phrase: "On y répète aussi le geste de mise en ligne lui-même."
---

## Définition

La **préproduction** est une **copie aussi fidèle que possible de la production** : mêmes versions, même réseau, données proches. C'est le dernier arrêt avant la mise en ligne.

## Analogie

La répétition générale d'une pièce, en costumes, sur la vraie scène.

## En pratique

```bash
./deploy.sh preprod 1.4.0     # même script, même paquet
./deploy.sh prod 1.4.0
```

## Pièges courants

- Laisser la préprod dériver de la prod : ses tests ne prouvent plus rien.
- Y copier les vraies données clients sans les anonymiser.

## À retenir

- Plus elle ressemble à la prod, moins on a de surprises.
- On y répète aussi le geste de mise en ligne lui-même.
