---
mot: NATIVE
titre: Image native
niveau: 3
voir_aussi: [GRAALVM, AOT, DOCKERFILE]
docs:
  - titre: Spring Boot – GraalVM Native Image Support
    url: https://docs.spring.io/spring-boot/reference/packaging/native-image/index.html
defis:
  - affirmation: "Une image native démarre aussi lentement qu'une JVM classique."
    reponse: faux
    explication: "Elle démarre en quelques dizaines de millisecondes."
    phrase: "Utiliser la réflexion sans la déclarer : la classe est introuvable à l'exécution."
  - affirmation: "Une image native se compile longuement, mais démarre vite."
    reponse: vrai
    explication: "C'est le compromis."
    phrase: "Démarrage rapide, compilation longue."
---

## Définition

Une **image native** est un **exécutable compilé en avance** avec GraalVM : démarrage en quelques millisecondes, peu de mémoire, mais pas de JVM à l'exécution. En échange, la compilation est longue et les astuces dynamiques (réflexion) sont déclarées à l'avance.

## Analogie

Un plat surgelé : prêt tout de suite, mais préparé longtemps avant.

## En pratique

```bash
./mvnw -Pnative native:compile      # produit un exécutable sans JVM
./target/demo                        # démarre en quelques millisecondes
```

## Pièges courants

- Utiliser la réflexion sans la déclarer : la classe est introuvable à l'exécution.
- Compiler en natif pendant le développement : chaque essai prend des minutes.

## À retenir

- Démarrage rapide, compilation longue.
- Réflexion à déclarer à l'avance.
