---
mot: MOCKBEAN
titre: MockBean
niveau: 2
voir_aussi: [MOCKMVC, SPYBEAN, SERVICE]
docs:
  - titre: Spring Boot – Mocking and Spying Beans
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.mocking-beans
defis:
  - affirmation: "`@MockBean` appelle le vrai code du bean remplacé."
    reponse: faux
    explication: "Elle le remplace par une doublure programmable."
    phrase: "Programmer un faux sans rien vérifier : le test ne prouve rien."
  - affirmation: "`@MockBean` remplace un bean du contexte de test par un faux contrôlé par le test."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Remplace un bean par un faux."
---

## Définition

`@MockBean` **remplace un bean du contexte de test par une doublure Mockito** : on programme ses réponses avec `when(...)`. Depuis Spring Boot 3.4, on lui préfère `@MockitoBean`.

## Analogie

Un acteur remplaçant qui ne connaît que les répliques prévues par le metteur en scène.

## En Java

```java
@MockBean ChatService service;       // fausse version injectée dans le contrôleur

@Test void lit() throws Exception {
    when(service.lit(3)).thenReturn(new Chat("Felix"));
}
```

## Pièges courants

- Programmer un faux sans rien vérifier : le test ne prouve rien.
- En abuser : trop de doublures rendent le test indépendant du vrai comportement.

## À retenir

- Remplace un bean par un faux.
- Préférer `@MockitoBean` depuis Boot 3.4.
