---
mot: FIXTURE
titre: Fixture
niveau: 2
voir_aussi: [ENTITY, REPOSITORY, TRANSACTION]
docs:
  - titre: JUnit 5 – Lifecycle
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-classes-and-methods
defis:
  - affirmation: "Une fixture est un test qui échoue volontairement."
    reponse: faux
    explication: "C'est un jeu de données qui met le test dans un état connu."
    phrase: "Partager une fixture modifiée entre tests : le résultat dépend de leur ordre."
  - affirmation: "`@BeforeEach` sert à préparer une fixture avant chaque test."
    reponse: vrai
    explication: "Elle s'exécute avant chacun."
    phrase: "État de départ connu."
---

## Définition

Une **fixture** est l'**état de départ préparé avant un test** : quelques objets enregistrés, un contexte connu. Chaque test repart de la même base, quel que soit l'ordre d'exécution.

## Analogie

Le plateau de départ d'un jeu d'échecs : chaque partie démarre à l'identique.

## En Java

```java
@BeforeEach
void prepare() {
    repo.deleteAll();
    repo.save(new Chat("Felix"));        // état de départ connu
}
```

## Pièges courants

- Partager une fixture modifiée entre tests : le résultat dépend de leur ordre.
- La rendre énorme : elle masque ce que le test vérifie.

## À retenir

- État de départ connu.
- Indépendante de l'ordre des tests.
