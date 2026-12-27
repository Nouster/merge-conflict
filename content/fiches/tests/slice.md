---
mot: SLICE
titre: "Test slice et Slice"
niveau: 3
voir_aussi: [PAGE, OFFSET, SERVICE, CONFIG]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html
defis:
  - affirmation: "Un test slice démarre moins de composants que l'application entière."
    reponse: vrai
    explication: "C'est ce qui le rend rapide."
    phrase: "Une tranche démarre plus vite que l'application entière."
  - affirmation: "Un `Slice` Spring Data connaît le nombre total de résultats."
    reponse: faux
    explication: "Il évite justement de compter."
    phrase: "Demander le nombre total à un `Slice`, qui ne le connaît pas."
---

## Définition

Un test slice **ne charge qu'une tranche de l'application**, par exemple la couche web. Spring Data a aussi un type `Slice`, une page de résultats sans total.

## Analogie

Répéter avec les seuls violons avant de réunir tout l'orchestre.

## En pratique

```text
@WebMvcTest(OrderController.class)  // couche web seulement
class OrderControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean OrderService service;

    @Test
    void liste() throws Exception {
        mvc.perform(get("/orders")).andExpect(status().isOk());
    }
}
```

## Pièges courants

- Attendre qu'un `@Service` soit chargé par `@WebMvcTest`.
- Demander le nombre total à un `Slice`, qui ne le connaît pas.

## À retenir

- Une tranche démarre plus vite que l'application entière.
- Les dépendances absentes se remplacent par des doublures.
