---
mot: PACKAGE
titre: package
niveau: 1
voir_aussi: [CLASSE, PUBLIC, MAIN]
docs:
  - titre: Tutoriel Java (Oracle) – Packages
    url: https://docs.oracle.com/javase/tutorial/java/package/index.html
defis:
  - affirmation: "Le nom du package n'a pas besoin de correspondre au dossier sur le disque."
    reponse: faux
    explication: "Sinon, la compilation échoue."
    phrase: "Un dossier sur le disque qui ne correspond pas au nom du package : la compilation échoue."
  - affirmation: "Un package se nomme en domaine inversé, comme `fr.boutique`."
    reponse: vrai
    explication: "Ça évite les collisions de noms."
    phrase: "Nom en domaine inversé : `fr.boutique`."
---

## Définition

Un **package** range les classes Java comme des **dossiers** : `fr.boutique.panier`. Il évite les conflits de noms et regroupe les classes qui vont ensemble.

## Analogie

Les rayons d'un supermarché : deux produits peuvent porter le même nom s'ils sont dans des rayons différents.

## En Java

```java
package fr.boutique.panier;   // première ligne du fichier

import java.util.List;        // une classe d'un autre package

class Panier {
    List<String> articles = List.of("clavier");
}
```

## Pièges courants

- Un dossier sur le disque qui ne correspond pas au nom du package : la compilation échoue.
- Tout mettre dans le package par défaut (sans nom) : impossible de l'importer ailleurs.

## À retenir

- Un dossier logique de classes.
- Nom en domaine inversé : `fr.boutique`.
