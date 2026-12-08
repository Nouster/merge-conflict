---
mot: UML
titre: UML
niveau: 1
voir_aussi: [PATRON, GOF, STRUCTURE]
docs:
  - titre: OMG – Unified Modeling Language
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Un diagramme jamais mis à jour finit par mentir."
    reponse: vrai
    explication: "Il ment plus qu'il n'aide."
    phrase: "Un diagramme jamais mis à jour : il ment plus qu'il n'aide."
  - affirmation: "Un diagramme UML doit montrer chaque détail du code."
    reponse: faux
    explication: "Il sert à discuter, pas à remplacer le code."
    phrase: "Dessiner chaque détail : un diagramme sert à discuter, pas à remplacer le code."
---

## Définition

**UML** (*Unified Modeling Language*) est un langage de **diagrammes** pour décrire un logiciel. Le **diagramme de classes** montre les classes, leurs attributs et leurs relations : c'est ainsi qu'on dessine les patrons de conception.

## Analogie

Le plan d'un architecte : on discute de la maison sur papier avant de couler le béton.

## En pratique

```bash
# Un diagramme de classes en texte, avec PlantUML :
cat > panier.puml <<'FIN'
class Panier { +total() : int }
class Article
Panier "1" o-- "*" Article
FIN
```

## Pièges courants

- Dessiner chaque détail : un diagramme sert à discuter, pas à remplacer le code.
- Un diagramme jamais mis à jour : il ment plus qu'il n'aide.

## À retenir

- Langage de diagrammes.
- Le diagramme de classes montre les patrons.
