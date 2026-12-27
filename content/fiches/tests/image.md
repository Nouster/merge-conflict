---
mot: IMAGE
titre: "Image de conteneur"
niveau: 2
voir_aussi: [DATABASE, BUILD, PINNED]
docs:
  - titre: "Docker Docs – What is an image?"
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/
defis:
  - affirmation: "En test, il vaut mieux fixer la version de l'image."
    reponse: vrai
    explication: "Le résultat reste reproductible."
    phrase: "Fixer la version de l'image utilisée en test."
  - affirmation: "Une image et un conteneur désignent la même chose."
    reponse: faux
    explication: "Le conteneur est une instance lancée à partir de l'image."
    phrase: "Confondre l'image avec le conteneur, qui en est une instance en cours d'exécution."
---

## Définition

Une **image** est un **modèle figé en lecture seule** : fichiers, programmes et réglages à partir desquels on démarre des conteneurs. Les tests d'intégration s'en servent pour obtenir le même service partout.

## Analogie

Un moule à gâteau : il ne se mange pas, mais chaque gâteau qui en sort a la même forme.

## En Java

```java
class ImageDeTest {
    static final String BASE = "postgres:16"; // nom et version de l'image

    static String[] commande() {
        return new String[] {"docker", "run", "--rm", "-e", "POSTGRES_PASSWORD=test", BASE};
    }
}
```

## Pièges courants

- Utiliser `latest` : la base de test peut changer sans qu'on l'ait demandé.
- Confondre l'image avec le conteneur, qui en est une instance en cours d'exécution.

## À retenir

- L'image est le modèle, le conteneur l'exécution.
- Fixer la version de l'image utilisée en test.
