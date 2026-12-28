---
mot: DUMMY
titre: "Dummy"
niveau: 2
voir_aussi: ["PUBLIC", "HAMCREST"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un dummy sert seulement à remplir un paramètre."
    reponse: vrai
    explication: "Il n'est jamais utilisé dans la logique testée."
    phrase: "Un dummy sert à remplir la signature"
  - affirmation: "Un dummy renvoie des réponses programmées."
    reponse: faux
    explication: "C'est le rôle d'un stub ou d'un mock, pas d'un dummy."
    phrase: "En attendre une réponse : un dummy sert seulement à remplir un paramètre."
---

## Définition

Double de test **sans comportement** : il ne sert qu'à remplir un paramètre qui n'est jamais utilisé. Il ne renvoie rien de simulé.

## Analogie

Une chaise vide à table, pour compléter le nombre de convives.

## En Java

```java
void test(Service service) {
    Client factice = new Client(); // jamais consulté
    service.enregistrer(factice);
}
```

## Pièges courants

- En attendre une réponse : un dummy sert seulement à remplir un paramètre.
- Le vérifier comme un mock : il ne devrait jamais être utilisé.

## À retenir

- Un dummy sert à remplir la signature
- Un dummy n'a pas de comportement
