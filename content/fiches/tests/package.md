---
mot: PACKAGE
titre: "Package"
niveau: 1
voir_aussi: [IMPORT, CLASS, FILE]
docs:
  - titre: "Java Tutorials – Packages"
    url: https://docs.oracle.com/javase/tutorial/java/package/packages.html
defis:
  - affirmation: "La déclaration `package` se place en tête de fichier."
    reponse: vrai
    explication: "Avant les imports."
    phrase: "La déclaration est en tête de fichier."
  - affirmation: "`import com.shop.*` importe aussi les sous-packages."
    reponse: faux
    explication: "L'étoile ne descend pas."
    phrase: "Croire que `import com.shop.*` importe aussi les sous-packages."
---

## Définition

Un package **regroupe des classes liées sous un même nom** et évite les conflits de noms. En Java, il correspond à une arborescence de dossiers.

## Analogie

Les rayons d'un magasin : deux articles peuvent porter le même nom dans deux rayons différents.

## En Java

```java
package com.shop.cart; // nom du package
import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;

class CartTest {
    @Test
    void videAuDepart() {
        assertEquals(0, new java.util.ArrayList<>().size());
    }
}
```

## Pièges courants

- Placer le fichier dans un dossier différent du package déclaré.
- Croire que `import com.shop.*` importe aussi les sous-packages.

## À retenir

- Le test reprend souvent le package de la classe testée.
- La déclaration est en tête de fichier.
