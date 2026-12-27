---
mot: STACK
titre: Pile (stack)
niveau: 2
voir_aussi: [HEAP, REFERENCE, STACKTRACE, VARIABLE]
docs:
  - titre: Wikipédia – Pile d'exécution
    url: https://fr.wikipedia.org/wiki/Pile_d%27ex%C3%A9cution
defis:
  - affirmation: "Les objets créés avec `new` sont stockés dans la pile."
    reponse: faux
    explication: "Ils sont dans le tas ; la pile ne garde que les références et les variables locales."
    phrase: "Une récursion sans condition d'arrêt remplit la pile : `StackOverflowError`."
  - affirmation: "Chaque appel de méthode ajoute un bloc à la pile."
    reponse: vrai
    explication: "Il contient ses variables locales et disparaît au retour."
    phrase: "Taille limitée."
---

## Définition

La **pile** (*stack*) est une zone mémoire qui contient, pour chaque appel de méthode en cours, ses **variables locales** et ses **paramètres**. Elle est **rapide**, de **taille limitée**, et se vide automatiquement au retour.

## Analogie

Une pile d'assiettes : la dernière posée est la première reprise.

## En Java

```java
class Demo {
    int profondeur(int n) {
        return profondeur(n + 1);    // appels sans fin : StackOverflowError
    }
}
```

## Pièges courants

- Une récursion sans condition d'arrêt remplit la pile : `StackOverflowError`.
- Croire que les objets y vivent : seules les références y sont.

## À retenir

- Appels, variables locales, références.
- Taille limitée.
