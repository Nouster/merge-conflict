---
mot: CARRIER
titre: "Carrier (propagation)"
niveau: 3
voir_aussi: ["MAPPER", "SANITIZE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Les en-têtes HTTP servent souvent de carrier pour le contexte de trace."
    reponse: vrai
    explication: "Ils voyagent avec chaque requête."
    phrase: "Transporte le contexte entre services"
  - affirmation: "Le contexte de trace ne quitte jamais le service d'origine."
    reponse: faux
    explication: "Il est transmis via un carrier."
    phrase: "Oublier de le transmettre à l'appel sortant : la trace s'arrête au premier service."
---

## Définition

Support qui **transporte le contexte de trace** d'un service à l'autre, souvent via des en-têtes HTTP.

## Analogie

Comme l'enveloppe qui transporte la lettre d'une ville à l'autre.

## En Java

```java
void demo(Map<String, String> headers) {
    headers.put("traceparent", "00-abc-def-01"); // le carrier porte le contexte
}
```

## Pièges courants

- Le prendre pour un stockage : il transporte le contexte, il ne le garde pas.
- Oublier de le transmettre à l'appel sortant : la trace s'arrête au premier service.

## À retenir

- Transporte le contexte entre services
- Souvent des en-têtes HTTP
