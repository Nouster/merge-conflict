---
mot: CHECKS
titre: Vérifications automatiques
niveau: 2
voir_aussi: [PROTECTION, REVIEWER, DRAFT, MENTION]
docs:
  - titre: GitHub – Vérifications d'état
    url: https://docs.github.com/fr/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks
defis:
  - affirmation: "Les vérifications d'une PR remplacent la revue humaine."
    reponse: faux
    explication: "Elles complètent la revue : un test vert ne dit pas si le code est lisible."
    phrase: "Relancer une vérification instable « pour voir » : on finit par ne plus lui faire confiance."
  - affirmation: "La fusion peut être bloquée tant que les vérifications ne passent pas."
    reponse: vrai
    explication: "C'est configurable dans les règles de protection."
    phrase: "Vert ou rouge, automatiquement."
---

## Définition

Les **vérifications** (*checks*) sont des **contrôles automatiques** lancés sur une PR : tests, lint, compilation. Elles passent au **vert** ou au **rouge** et peuvent **bloquer la fusion**.

## Analogie

Le contrôle technique avant de rendre un véhicule : tout doit être au vert.

## En pratique

```bash
gh pr checks 42              # liste les vérifications et leur état
gh pr checks 42 --watch      # attend la fin
```

## Pièges courants

- Relancer une vérification instable « pour voir » : on finit par ne plus lui faire confiance.
- Les désactiver pour fusionner plus vite : le jour d'un vrai bug, personne ne le voit.

## À retenir

- Vert ou rouge, automatiquement.
- Peuvent bloquer la fusion.
