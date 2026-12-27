---
mot: RUNNER
titre: Runner
niveau: 2
voir_aussi: [RUN, SUITE, REPORT]
docs:
  - titre: Guide JUnit
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un fichier qui ne suit pas les règles de découverte peut ne jamais être exécuté."
    reponse: vrai
    explication: "Le runner ne le voit pas."
    phrase: "Un fichier qui ne suit pas les règles de découverte peut ne jamais être exécuté."
  - affirmation: "La bibliothèque d'assertions et le lanceur de tests sont forcément la même chose."
    reponse: faux
    explication: "Leurs rôles sont distincts."
    phrase: "Confondre la bibliothèque d'assertions avec le programme qui lance les tests."
---

## Définition

Le runner est **le programme qui découvre les tests, les lance et rapporte les verdicts**. En CI, le mot désigne aussi la machine qui exécute les jobs.

## Analogie

Le chef d'orchestre qui fait jouer chaque partition et note les fausses notes.

## En pratique

```bash
npx jest             # découvre et exécute les tests
npx playwright test  # même rôle pour le bout en bout
node --test          # runner intégré à Node
```

## Pièges courants

- Croire qu'un fichier mal nommé sera quand même découvert.
- Confondre la bibliothèque d'assertions avec le programme qui lance les tests.

## À retenir

- Un fichier qui ne suit pas les règles de découverte peut ne jamais être exécuté.
- Ses règles de nommage comptent.
