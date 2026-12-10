---
mot: SIEM
titre: SIEM
niveau: 3
voir_aussi: [TEMOIN, EDR, LATERAL]
docs:
  - titre: ANSSI – Recommandations de sécurité pour la journalisation
    url: https://cyber.gouv.fr/publications/recommandations-de-securite-pour-la-mise-en-oeuvre-dun-systeme-de-journalisation
defis:
  - affirmation: "Un SIEM remplace la lecture des journaux par des humains."
    reponse: faux
    explication: "Ses alertes doivent être traitées."
    phrase: "Ses alertes ne servent que si quelqu'un les traite."
  - affirmation: "Un SIEM corrèle des événements de plusieurs machines."
    reponse: vrai
    explication: "Ce qu'aucun journal seul ne montre."
    phrase: "Un SIEM corrèle des événements de plusieurs machines."
---

## Définition

Un **SIEM** (Security Information and Event Management) **centralise** les journaux de toutes les machines et applications, et les **corrèle** pour lever des alertes : connexion réussie après cent échecs, compte utilisé depuis deux pays en une heure. Il ne vaut que par les règles qu'on y met et les alertes qu'on traite.

## Analogie

La salle de contrôle d'un aéroport, où arrivent toutes les caméras et tous les capteurs.

## En pratique

```yaml
# Règle Sigma : beaucoup d'échecs de connexion puis un succès
title: Force brute réussie
logsource:
  product: windows
  service: security
detection:
  echec:
    EventID: 4625
  succes:
    EventID: 4624
  condition: echec | count() by IpAddress > 20 and succes
```

## Pièges courants

- Envoyer tous les journaux sans jamais écrire de règle.
- Laisser les alertes s'accumuler sans personne pour les traiter.

## À retenir

- Un SIEM corrèle des événements de plusieurs machines.
- Ses alertes ne servent que si quelqu'un les traite.
