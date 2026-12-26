---
mot: "CONCERN"
titre: "Préoccupation"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Séparer affichage et stockage permet de changer l'un sans l'autre."
    reponse: vrai
    explication: "Les sujets sont isolés."
    phrase: "Une partie, un sujet."
  - affirmation: "La séparation des préoccupations impose un seul fichier par application."
    reponse: faux
    explication: "Elle sépare, au contraire."
    phrase: "Mettre SQL, calculs et HTML dans la même classe."
---

## Définition

La **séparation des préoccupations** confie **chaque sujet à une partie distincte** du programme.

## Analogie

Dans un restaurant, la cuisine, la salle et la caisse ont chacune leur travail.

## En Java

```java
interface OrderView { void show(String order); }     // affichage
interface OrderStore { void save(String order); }    // stockage
```

## Pièges courants

- Mettre SQL, calculs et HTML dans la même classe.
- Découper si finement qu'on ne suit plus rien.

## À retenir

- Une partie, un sujet.
- Elle rend les changements locaux.
