---
mot: UNIT
titre: "Unité testée"
niveau: 1
voir_aussi: [UNITTEST, MOCK, METHOD, CLASS]
docs:
  - titre: "JUnit 5 – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Une unité peut regrouper quelques classes liées."
    reponse: vrai
    explication: "La taille dépend de l'équipe."
    phrase: "Une unité peut être une méthode, une classe ou quelques classes liées."
  - affirmation: "Une unité traverse forcément la base de données."
    reponse: faux
    explication: "Elle se vérifie seule."
    phrase: "Une unité est un petit morceau de code vérifiable seul."
---

## Définition

Une unité est **la plus petite partie du code qu'on peut vérifier seule**, souvent une méthode ou une classe. La vérifier à part permet de savoir tout de suite où se trouve une panne.

## Analogie

Tester une ampoule seule sur son support avant de la remettre dans le lustre.

## En Java

```java
class Tva {
    // une unité : une petite méthode, sans base ni réseau
    static int ajouter(int prixHt) {
        return prixHt + prixHt * 20 / 100;
    }
}
```

## Pièges courants

- Appeler « unité » un parcours entier qui traverse la base et le réseau.
- Croire qu'une unité est forcément une seule méthode.

## À retenir

- Une unité est un petit morceau de code vérifiable seul.
- Une unité peut être une méthode, une classe ou quelques classes liées.
