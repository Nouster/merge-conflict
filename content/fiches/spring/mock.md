---
mot: MOCK
titre: Doublure (mock)
niveau: 2
voir_aussi: [MOCKBEAN, SPYBEAN, JUNIT]
docs:
  - titre: Mockito – Documentation
    url: https://site.mockito.org/
defis:
  - affirmation: "Un mock exécute le vrai code de l'objet qu'il remplace."
    reponse: faux
    explication: "Il le remplace par un faux programmé."
    phrase: "Doubler tout le monde : le test ne vérifie plus rien de réel."
  - affirmation: "On programme un mock pour qu'il réponde ce que le test attend."
    reponse: vrai
    explication: "C'est son principe."
    phrase: "Un faux objet programmé."
---

## Définition

Un **mock** est une **doublure d'un objet réel**, programmée pour répondre exactement comme le test l'a prévu. Il isole la classe testée de ses dépendances.

## Analogie

Un partenaire de répétition qui ne connaît que les répliques prévues.

## En Java

```java
ChatService service = mock(ChatService.class);
when(service.lit(3)).thenReturn(new Chat("Felix"));
```

## Pièges courants

- Doubler tout le monde : le test ne vérifie plus rien de réel.
- Programmer un mock sans l'utiliser : le test passe sans rien tester.

## À retenir

- Un faux objet programmé.
- Il isole la classe testée.
