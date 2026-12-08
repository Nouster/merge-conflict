---
mot: SONAR
titre: SonarQube
niveau: 3
voir_aussi: [LINT, COUVERTURE, REFACTORING]
docs:
  - titre: SonarQube – SonarSource
    url: https://www.sonarsource.com/products/sonarqube/
defis:
  - affirmation: "Sans les rapports de couverture, Sonar affiche 0 % de couverture."
    reponse: vrai
    explication: "Il ne lance pas les tests lui-même."
    phrase: "Lancer l'analyse sans les rapports de couverture : la couverture affichée est de 0 %."
  - affirmation: "La quality gate doit viser surtout l'ancien code."
    reponse: faux
    explication: "Elle vise surtout le nouveau code."
    phrase: "Fixer une quality gate impossible sur l'ancien code : on vise surtout le nouveau code."
---

## Définition

**SonarQube** est une plateforme d'analyse de qualité du code. À chaque analyse, elle signale des **bugs** probables, des **failles** de sécurité, des **code smells** (code difficile à maintenir), mesure la duplication et récupère la **couverture** des tests. Une **quality gate** peut bloquer une fusion si, par exemple, le nouveau code est trop peu couvert.

## Analogie

Le contrôle technique annuel d'une voiture : il ne conduit pas à votre place, mais il note chaque défaut, du plus grave au plus anodin, et peut refuser la voiture.

## En Java

```java
import java.util.List;

class Rapport {
    // Signalé par Sonar : variable « inutile » jamais utilisée
    static int compter(List<String> lignes) {
        int inutile = 0;
        int total = 0;
        for (String l : lignes) {
            if (!l.isBlank()) total++;
        }
        return total;
    }

    // Signalé par Sonar : comparaison de chaînes avec == au lieu de equals
    static boolean estVide(String s) {
        return s == "";
    }
}
```

```bash
# Analyse d'un projet Maven envoyée à un serveur SonarQube
mvn clean verify sonar:sonar -Dsonar.host.url=http://localhost:9000
```

## Pièges courants

- Corriger les alertes une à une sans réfléchir : certaines sont des faux positifs à marquer comme tels.
- Fixer une quality gate impossible sur l'ancien code : on vise surtout le nouveau code.
- Lancer l'analyse sans les rapports de couverture : la couverture affichée est de 0 %.

## À retenir

- Bugs, vulnérabilités, code smells, duplication, couverture.
- La quality gate bloque sur le nouveau code.
- Complète les tests, ne les remplace pas.
