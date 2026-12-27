---
mot: PULSAR
titre: "Messagerie Apache Pulsar"
niveau: 3
voir_aussi: [TOPIC]
docs:
  - titre: "Documentation Apache Pulsar"
    url: https://pulsar.apache.org/docs/
defis:
  - affirmation: "Pulsar sépare le stockage des messages de leur diffusion, ce qui facilite la montée en charge."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Pulsar sépare le stockage des messages de leur diffusion, ce qui facilite la montée en charge."
    phrase: "Pulsar sépare le stockage des messages de leur diffusion, ce qui facilite la montée en charge."
  - affirmation: "Pulsar est une base de données relationnelle qui s'interroge en SQL."
    reponse: faux
    explication: "C'est une plateforme de messagerie distribuée."
    phrase: "Croire que Pulsar est une base de données SQL : c'est une messagerie, pas un moteur de requêtes."
---

## Définition

**Pulsar** est une plateforme de messagerie distribuée d'Apache, qui sépare le stockage des messages de leur diffusion aux consommateurs. Les messages sont organisés en topics persistants, lus par abonnements.

## Analogie

Une poste centrale avec des boîtes aux lettres conservées, que chaque destinataire lit à son rythme.

## En pratique

```text
persistent://public/default/commandes
persistent://public/default/paiements
```

## Pièges courants

- Croire que Pulsar est une base de données SQL : c'est une messagerie, pas un moteur de requêtes.
- Confondre Pulsar et Kafka : les deux sont de la messagerie, mais leur architecture de stockage diffère.

## À retenir

- Pulsar sépare le stockage des messages de leur diffusion, ce qui facilite la montée en charge.
- Dans Pulsar, un topic persistant s'identifie par un chemin `persistent://tenant/namespace/topic`.
