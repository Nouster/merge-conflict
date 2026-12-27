---
mot: EMAIL
titre: "@Email"
niveau: 2
voir_aussi: ["NOTNULL", "CONFLICT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "@Email contrôle la forme de l'adresse."
    reponse: vrai
    explication: "Il ne vérifie pas si elle est réelle."
    phrase: "Format seulement"
  - affirmation: "@Email prouve que la boîte existe."
    reponse: faux
    explication: "Il contrôle seulement la forme."
    phrase: "@Email confirme que l'adresse est réelle."
---

## Définition

**@Email** vérifie que le texte ressemble à une adresse, sans envoyer de message ni tester qu'elle existe.

## Analogie

Comme un contrôle qu'une enveloppe porte bien une adresse, sans savoir si le destinataire existe.

## En Java

```java
public class Inscription {
    @Email // vérifie seulement la forme x@y.z
    private String courriel;
}
```

## Pièges courants

- @Email confirme que l'adresse est réelle.
- @Email envoie un mail de test.

## À retenir

- Format seulement
- Vérifier l'existence demande un envoi
