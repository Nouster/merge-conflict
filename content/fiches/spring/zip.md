---
mot: ZIP
titre: "Archive ZIP"
niveau: 2
voir_aussi: ["GZIP", "DATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un ZIP peut contenir plusieurs fichiers dans une seule archive."
    reponse: vrai
    explication: "Chaque fichier devient une entrée de l'archive."
    phrase: "Plusieurs fichiers dans une seule archive."
  - affirmation: "Un ZIP ne peut contenir qu'un seul fichier."
    reponse: faux
    explication: "Il regroupe plusieurs entrées, dont des dossiers."
    phrase: "Une archive n'est pas forcément compressée."
---

## Définition

Format d'**archive** qui regroupe plusieurs fichiers, souvent **compressés**, dans un seul fichier.

## Analogie

Comme une boîte où l'on range plusieurs documents, pliés pour gagner de la place.

## En Java

```java
try (ZipOutputStream zip = new ZipOutputStream(sortie)) {
    zip.putNextEntry(new ZipEntry("rapport.txt")); // une entrée par fichier
}
```

## Pièges courants

- Une archive n'est pas forcément compressée.
- Le format n'est pas le même que celui de gzip, un seul fichier compressé.

## À retenir

- Plusieurs fichiers dans une seule archive.
- Chaque fichier devient une entrée.
