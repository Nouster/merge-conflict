---
mot: COMPILE
titre: "Compilation"
niveau: 1
voir_aussi: [BUMP, INSTALL, MVN]
docs:
  - titre: "Apache Maven – Compilation"
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "La compilation détecte certaines erreurs avant l'exécution."
    reponse: vrai
    explication: "Beaucoup d'erreurs sont détectées à ce moment."
    phrase: "Source vers exécutable."
  - affirmation: "Un code qui compile est forcément correct."
    reponse: faux
    explication: "Compiler sur une autre version peut changer le résultat."
    phrase: "Un code qui compile n'est pas forcément correct : il faut le tester."
---

## Définition

**Compiler** traduit le code source en code exécutable. Beaucoup d'erreurs sont détectées à ce moment.

## Analogie

Traduire un livre avant de le publier.

## En pratique

```bash
mvn compile   # .java devient .class
```

## Pièges courants

- Un code qui compile n'est pas forcément correct : il faut le tester.
- Compiler sur une autre version peut changer le résultat.

## À retenir

- Source vers exécutable.
- Les erreurs de type sortent ici.
