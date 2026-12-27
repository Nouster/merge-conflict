---
mot: EXCLUDE
titre: Exclure des tests
niveau: 2
voir_aussi: [TAG, SKIP, SUITE, DISABLED]
docs:
  - titre: JUnit 5 – User Guide
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Une exclusion filtre l'exécution sans supprimer le code."
    reponse: vrai
    explication: "Les tests restent disponibles ailleurs."
    phrase: "Une exclusion filtre l'exécution, pas le code."
  - affirmation: "Un test écarté n'a plus besoin d'être lancé nulle part."
    reponse: faux
    explication: "Sans autre exécution, il ne protège plus rien."
    phrase: "Exclure des tests gênants et ne plus jamais les lancer."
---

## Définition

**Exclure** consiste à **retirer des tests ou des fichiers d'une exécution** selon un critère, comme une étiquette ou un chemin. Les tests restent dans le code et peuvent être lancés ailleurs.

## Analogie

Un filtre de messagerie : les courriers sont gardés, mais n'apparaissent pas dans cette vue.

## En pratique

```bash
mvn test -DexcludedGroups=lent            # Surefire : sans les tests étiquetés lent
npx playwright test --grep-invert @lent   # Playwright : même idée
```

## Pièges courants

- Exclure des tests gênants et ne plus jamais les lancer.
- Mal orthographier une étiquette : rien n'est écarté.

## À retenir

- Une exclusion filtre l'exécution, pas le code.
- Prévoir une autre exécution pour les tests écartés.
