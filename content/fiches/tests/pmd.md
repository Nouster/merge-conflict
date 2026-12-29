---
mot: PMD
titre: PMD
niveau: 3
voir_aussi: []
docs:
- titre: Documentation PMD
  url: https://pmd.github.io/
defis:
- affirmation: Le jeu de règles se configure selon le projet.
  reponse: vrai
  explication: L'analyse statique examine le code sans l'exécuter.
  phrase: L'analyse statique examine le code sans l'exécuter.
- affirmation: Un code sans alerte PMD est forcément correct.
  reponse: faux
  explication: L'analyse statique ne remplace pas les tests.
  phrase: 'Croire qu''un rapport vide prouve que le code est juste : l''analyse statique ne remplace pas les tests.'
---

## Définition

PMD est **un analyseur statique qui inspecte le code source** à la recherche de mauvaises pratiques. Il signale des défauts avant toute exécution.

## Analogie

Un correcteur qui relit le manuscrit sans attendre que la pièce soit jouée.

## En pratique

```text
public class Panier {
    int total(int prix) {
        int remise = 10; // variable locale jamais lue, signalée par PMD
        return prix;
    }
}
```

## Pièges courants

- Croire qu'un rapport vide prouve que le code est juste : l'analyse statique ne remplace pas les tests.
- Activer toutes les règles d'un coup : choisir un jeu de règles utile à l'équipe.

## À retenir

- L'analyse statique examine le code sans l'exécuter.
- Il se branche dans le build Maven ou Gradle.
