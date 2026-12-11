---
mot: LINT
titre: Linter
niveau: 3
voir_aussi: [SONAR, REFACTORING, BDD]
docs:
  - titre: Checkstyle
    url: https://checkstyle.org/
  - titre: Wikipédia – Lint (software)
    url: https://en.wikipedia.org/wiki/Lint_(software)
defis:
  - affirmation: "Activer toutes les règles d'un coup sur un vieux projet est la bonne approche."
    reponse: faux
    explication: "Des milliers d'alertes que personne ne lit."
    phrase: "Activer toutes les règles d'un coup sur un vieux projet : des milliers d'alertes que personne ne lit."
  - affirmation: "Un linter analyse le code sans l'exécuter."
    reponse: vrai
    explication: "Au fil de l'écriture."
    phrase: "Analyse sans exécution, au fil de l'écriture."
---

## Définition

Un **linter** analyse le code **sans l'exécuter** pour repérer les erreurs de style et les pièges courants : variable inutilisée, import oublié, accolade manquante, nom mal formé. En Java, on utilise **Checkstyle**, PMD ou SpotBugs, souvent branchés sur le build pour que la CI échoue si une règle n'est pas respectée.

## Analogie

Le correcteur orthographique d'un traitement de texte : il souligne les fautes au fil de l'écriture, avant même que quelqu'un relise.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Exemple {
    // Signalé par un linter : nom de constante pas en MAJUSCULES, import inutilisé (ArrayList),
    // et if sans accolades
    static final int maxEssais = 3;

    static boolean reessayer(int essai) {
        if (essai < maxEssais) return true;
        return false;
    }

    static List<String> vide() {
        return List.of();
    }
}
```

```bash
# Faire échouer le build si une règle Checkstyle n'est pas respectée
mvn checkstyle:check
```

## Pièges courants

- Activer toutes les règles d'un coup sur un vieux projet : des milliers d'alertes que personne ne lit.
- Désactiver une règle localement à chaque alerte au lieu de corriger.
- Ne pas brancher le linter sur la CI : les règles sont oubliées.

## À retenir

- Analyse sans exécution, au fil de l'écriture.
- Règles partagées par l'équipe, vérifiées en CI.
- Commencer par peu de règles, puis durcir.
