---
mot: UML
titre: UML
niveau: 1
voir_aussi: []
docs:
- titre: Documentation UML
  url: https://www.omg.org/spec/UML/
defis:
- affirmation: Dans un diagramme de classes, le signe - indique un membre privé.
  reponse: vrai
  explication: Le signe - marque un membre privé.
  phrase: Le signe - marque un membre privé.
- affirmation: Le losange plein représente une agrégation, où la partie survit au tout.
  reponse: faux
  explication: Le plein marque la composition, le vide l'agrégation.
  phrase: 'Confondre les losanges : le plein marque la composition, le vide l''agrégation.'
---

## Définition

Langage graphique normalisé pour **modéliser la structure et le comportement d'un logiciel**. Il donne à une équipe des symboles communs avant ou après le code.

## Analogie

Le plan d'architecte d'une maison, lu de la même façon par tous les métiers.

## En pratique

```text
+------------------+
|      Compte      |   <- nom de la classe
+------------------+
| - solde : int    |   <- attribut privé
| + deposer(m)     |
+------------------+
```

## Pièges courants

- Confondre les losanges : le plein marque la composition, le vide l'agrégation.
- Vouloir tout dessiner : ne montrer que ce qui aide la discussion.

## À retenir

- Le signe - marque un membre privé.
- Un diagramme est un modèle, pas le code.
