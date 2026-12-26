---
mot: TAGS
titre: Tags de test
niveau: 2
voir_aussi: [TAG, SMOKE, EXCLUDE]
docs:
  - titre: "JUnit – Tagging and Filtering"
    url: https://docs.junit.org/current/user-guide/#writing-tests-tagging-and-filtering
defis:
  - affirmation: "Les tags permettent de choisir les tests à lancer."
    reponse: vrai
    explication: "Par inclusion ou exclusion."
    phrase: "Les étiquettes servent à choisir les tests à lancer."
  - affirmation: "Un test étiqueté lent peut ne plus jamais être lancé."
    reponse: faux
    explication: "Il doit finir par tourner."
    phrase: "La CI doit finir par tous les exécuter."
---

## Définition

Les **tags** sont des étiquettes posées sur les tests pour les **filtrer au lancement** : rapides, lents, fumée, base de données. Un même test peut en porter plusieurs.

## Analogie

Les pastilles de couleur sur des dossiers : on sort seulement les rouges.

## En Java

```java
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class CommandeTest {
    @Test
    @Tag("lent")
    @Tag("base")   // plusieurs étiquettes sur le même test
    void enregistreLaCommande() {
    }
}
```

## Pièges courants

- Mal orthographier une étiquette : le filtre ignore le test sans rien dire.
- Exclure les tests lents et ne plus jamais les lancer.

## À retenir

- Les étiquettes servent à choisir les tests à lancer.
- La CI doit finir par tous les exécuter.
