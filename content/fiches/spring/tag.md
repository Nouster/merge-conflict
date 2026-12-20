---
mot: TAG
titre: Tag
niveau: 3
voir_aussi: [COMPTEUR, MICROMETER, HEADER]
docs:
  - titre: Micrometer – Tags
    url: https://docs.micrometer.io/micrometer/reference/concepts/naming.html
defis:
  - affirmation: "Un tag peut prendre n'importe quelle valeur sans conséquence."
    reponse: faux
    explication: "Trop de valeurs différentes fait exploser le nombre de séries."
    phrase: "Un identifiant d'utilisateur en tag : une série par utilisateur, l'outil sature."
  - affirmation: "`uri=/chats` et `status=200` sont des tags d'une mesure."
    reponse: vrai
    explication: "Ils permettent de filtrer et regrouper."
    phrase: "Paire clé/valeur sur une mesure."
---

## Définition

Un **tag** est une **paire clé/valeur ajoutée à une mesure** (`uri=/chats`, `status=200`) pour filtrer ou regrouper. Il faut éviter les valeurs trop nombreuses.

## Analogie

L'étiquette d'une boîte : « cuisine », « fragile » ; on retrouve les boîtes par étiquette.

## En Java

```java
registre.counter("commandes", "pays", "FR", "mode", "carte").increment();
```

## Pièges courants

- Un identifiant d'utilisateur en tag : une série par utilisateur, l'outil sature.
- Changer le nom d'un tag : l'ancien historique est perdu.

## À retenir

- Paire clé/valeur sur une mesure.
- Peu de valeurs différentes.
