---
mot: MANIFEST
titre: "Manifeste"
niveau: 3
voir_aussi: [JAR, MAIN]
docs:
  - titre: "The Java Tutorials – Using JAR Files"
    url: https://docs.oracle.com/javase/tutorial/deployment/jar/basicsindex.html
defis:
  - affirmation: "`java -jar` lit `Main-Class` dans le manifeste."
    reponse: vrai
    explication: "C'est ainsi qu'il trouve l'entrée."
    phrase: "Il vit dans `META-INF`."
  - affirmation: "Le manifeste contient le code compilé."
    reponse: faux
    explication: "Il ne contient que des métadonnées."
    phrase: "Oublier la ligne `Main-Class` pour un JAR exécutable."
---

## Définition

Le manifeste est le **fichier `MANIFEST.MF`** d'un JAR qui décrit son contenu, dont la classe principale.

## Analogie

L'étiquette d'expédition d'un colis.

## En pratique

```bash
printf 'Main-Class: Main\n' > manifest.txt
jar --create --file app.jar --manifest manifest.txt -C classes .
```

## Pièges courants

- Oublier la ligne `Main-Class` pour un JAR exécutable.
- Oublier le retour à la ligne final.

## À retenir

- Il vit dans `META-INF`.
- Il déclare `Main-Class`.
