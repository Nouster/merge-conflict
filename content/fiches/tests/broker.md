---
mot: BROKER
titre: Broker de messages
niveau: 2
voir_aussi: [ASYNC, ISOLATION, SERVER]
docs:
  - titre: Testcontainers – Kafka
    url: https://java.testcontainers.org/modules/kafka/
defis:
  - affirmation: "Un broker découple producteurs et consommateurs."
    reponse: vrai
    explication: "Chacun ne parle qu'à l'intermédiaire."
    phrase: "Le broker découple producteurs et consommateurs."
  - affirmation: "Juste après la publication, le consommateur a forcément terminé."
    reponse: faux
    explication: "La livraison et le traitement sont asynchrones."
    phrase: "Vérifier l'effet juste après la publication : le traitement est asynchrone."
---

## Définition

Un **broker** est un **intermédiaire qui reçoit des messages et les met à disposition des consommateurs**. Producteur et consommateur n'ont pas besoin de se connaître ni d'être disponibles au même instant.

## Analogie

Un bureau de poste avec des boîtes : l'expéditeur dépose, le destinataire relève quand il peut.

## En pratique

```text
test d'intégration
  producteur  --> [ broker : file "commandes" ] --> consommateur
  1. démarrer un broker jetable (conteneur)
  2. publier un message
  3. attendre, avec un délai maximum, l'effet du consommateur
```

## Pièges courants

- Vérifier l'effet juste après la publication : le traitement est asynchrone.
- Partager le broker d'une équipe entre les tests : les messages se mélangent.

## À retenir

- Le broker découple producteurs et consommateurs.
- En test, préférer un broker jetable et attendre avec un délai maximum.
