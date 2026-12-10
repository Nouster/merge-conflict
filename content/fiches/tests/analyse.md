---
mot: ANALYSE
titre: Analyse statique
niveau: 3
voir_aussi: [SONAR, LINT, SPOTBUGS, CHECKSTYLE]
docs:
  - titre: Wikipédia – Analyse statique de programmes
    url: https://fr.wikipedia.org/wiki/Analyse_statique_de_programmes
defis:
  - affirmation: "L'analyse statique exécute le code pour trouver les bugs."
    reponse: faux
    explication: "Elle examine le code sans l'exécuter."
    phrase: "L'analyse statique examine le code sans l'exécuter."
  - affirmation: "L'analyse statique complète les tests, elle ne les remplace pas."
    reponse: vrai
    explication: "Elle trouve d'autres sortes de problèmes."
    phrase: "L'analyse statique complète les tests."
---

## Définition

L'**analyse statique** examine le code **sans l'exécuter** : style, bugs probables, failles, complexité, duplication. Elle trouve vite des problèmes que les tests ne cherchent pas, et l'inverse : elle **complète** les tests.

## Analogie

Relire une recette avant de cuisiner : on repère qu'il manque le sel sans allumer le four.

## En Java

```java
class Exemple {
    boolean memeNom(String a, String b) {
        return a == b;   // un analyseur signale : comparaison de chaînes avec == au lieu de equals()
    }
}
```

## Pièges courants

- Croire que l'analyse statique remplace les tests.
- Activer toutes les règles d'un coup : des milliers d'alertes que personne ne lit.

## À retenir

- L'analyse statique examine le code sans l'exécuter.
- L'analyse statique complète les tests.
