---
mot: INSERT
titre: "INSERT"
niveau: 1
voir_aussi: ["PATCH", "EXISTS"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "L'instruction INSERT ajoute de nouvelles lignes dans une table."
    reponse: vrai
    explication: "Elle crée des lignes, sans toucher aux existantes."
    phrase: "INSERT ajoute"
  - affirmation: "L'instruction INSERT supprime toutes les lignes d'une table."
    reponse: faux
    explication: "C'est le rôle de DELETE."
    phrase: "INSERT modifie une ligne existante"
---

## Définition

Instruction SQL qui **ajoute** une ou plusieurs lignes dans une table.

## Analogie

Comme ajouter une fiche neuve dans un classeur.

## En pratique

```text
INSERT INTO chats (nom) VALUES ('Tom'); -- ajoute une ligne
```

## Pièges courants

- INSERT modifie une ligne existante
- INSERT supprime les lignes

## À retenir

- INSERT ajoute
- Il ne modifie pas l'existant
