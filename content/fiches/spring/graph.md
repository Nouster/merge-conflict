---
mot: GRAPH
titre: "Graphe de dépendances"
niveau: 1
voir_aussi: ["POM", "PARENT"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Le graphe de dépendances Maven peut être affiché avec dependency:tree."
    reponse: vrai
    explication: "Cette commande affiche l'arborescence des dépendances."
    phrase: "Un graphe relie des nœuds"
  - affirmation: "Maven ignore les dépendances transitives."
    reponse: faux
    explication: "Maven résout les dépendances transitives et les affiche dans le graphe."
    phrase: "Lire seulement les dépendances directes : chacune en amène d'autres."
---

## Définition

Structure de **nœuds** reliés par des arêtes. Maven construit un graphe des dépendances d'un projet.

## Analogie

Comme un plan de métro où chaque station est reliée à ses voisines.

## En pratique

```bash
mvn dependency:tree # affiche le graphe des dépendances
```

## Pièges courants

- Lire seulement les dépendances directes : chacune en amène d'autres.
- Croire toutes les versions gardées : en cas de conflit, Maven n'en retient qu'une.

## À retenir

- Un graphe relie des nœuds
- La commande tree l'affiche
