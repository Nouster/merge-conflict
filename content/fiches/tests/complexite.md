---
mot: COMPLEXITE
titre: Complexité cyclomatique
niveau: 3
voir_aussi: [REFACTORING, SONAR, SEUIL]
docs:
  - titre: Wikipédia – Nombre cyclomatique
    url: https://fr.wikipedia.org/wiki/Nombre_cyclomatique
defis:
  - affirmation: "La complexité cyclomatique compte le nombre de lignes d'une méthode."
    reponse: faux
    explication: "Elle compte les chemins possibles."
    phrase: "La complexité cyclomatique compte les chemins possibles."
  - affirmation: "La complexité cyclomatique donne le nombre minimal de tests pour passer par chaque chemin."
    reponse: vrai
    explication: "Un par chemin indépendant."
    phrase: "Elle donne le nombre minimal de tests pour couvrir chaque chemin."
---

## Définition

La **complexité cyclomatique** compte les **chemins indépendants** dans une méthode : 1, plus 1 par `if`, boucle, `case` ou `&&`. Au-delà d'environ 10, la méthode devient difficile à lire et à tester : on la **découpe**.

## Analogie

Un plan de métro : plus il y a de correspondances, plus il y a de trajets possibles à vérifier.

## En Java

```java
class Tarif {
    // complexité = 1 + 3 (trois if) = 4 → au moins 4 tests pour couvrir chaque chemin
    static int prix(int age, boolean etudiant) {
        if (age < 4) return 0;
        if (age < 12) return 5;
        if (etudiant) return 7;
        return 10;
    }
}
```

## Pièges courants

- Couper une méthode complexe en morceaux sans logique, juste pour baisser le chiffre.
- Confondre longueur et complexité : une méthode longue mais linéaire reste simple.

## À retenir

- La complexité cyclomatique compte les chemins possibles.
- Elle donne le nombre minimal de tests pour couvrir chaque chemin.
