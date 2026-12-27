---
mot: ARCHITECTURE
titre: "Tests d'architecture"
niveau: 3
voir_aussi: [LAYER, ONION, RESIDE, RULE]
docs:
  - titre: "ArchUnit – User Guide"
    url: https://www.archunit.org/userguide/html/000_Index.html
defis:
  - affirmation: "ArchUnit peut contrôler les dépendances entre paquets."
    reponse: vrai
    explication: "Les couches sont définies par des paquets."
    phrase: "Les règles portent sur les dépendances entre paquets."
  - affirmation: "Déclarer une règle suffit, même sans l'exécuter."
    reponse: faux
    explication: "Sans `check`, rien n'est vérifié."
    phrase: "Écrire la règle sans jamais l'exécuter avec `check`."
---

## Définition

L'**architecture** est l'**organisation des parties d'un logiciel et de leurs dépendances**. ArchUnit la vérifie par des tests qui échouent dès qu'une règle est violée.

## Analogie

Le plan d'un immeuble : la cuisine ne doit pas ouvrir sur la cage d'ascenseur.

## En pratique

```text
import static com.tngtech.archunit.library.Architectures.layeredArchitecture;

class Couches {
    Object regle() {
        return layeredArchitecture().consideringAllDependencies()
                .layer("Web").definedBy("..web..")
                .layer("Service").definedBy("..service..")
                .whereLayer("Web").mayNotBeAccessedByAnyLayer(); // règle vérifiée
    }
}
```

## Pièges courants

- Écrire la règle sans jamais l'exécuter avec `check`.
- Geler trop de violations et ne plus les corriger.

## À retenir

- Une règle automatisée vaut mieux qu'un schéma oublié.
- Les règles portent sur les dépendances entre paquets.
