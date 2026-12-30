---
mot: BOTNET
titre: "Botnet"
niveau: 1
voir_aussi: [BOT, VIRUS, DDOS]
docs:
  - titre: Cybermalveillance – Virus informatique
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un objet connecté ne peut pas faire partie d'un botnet."
    reponse: faux
    explication: "Caméras et routeurs en sont des cibles fréquentes."
    phrase: "Un botnet est fait de machines infectées commandées à distance."
  - affirmation: "Un botnet peut servir à une attaque par déni de service distribuée."
    reponse: vrai
    explication: "Des milliers de machines envoient des requêtes en même temps."
    phrase: "Changer les mots de passe d'usine et mettre à jour limite l'enrôlement."
---

## Définition

Un **botnet** est un **réseau de machines infectées pilotées à distance**. Ensemble, elles servent à saturer des sites, envoyer des courriels indésirables ou voler des données.

## Analogie

Une armée de somnambules qui obéit à un seul chef d'orchestre.

## En pratique

```bash
# Repérer des connexions sortantes inattendues sur une machine
ss -tunp state established
```

## Pièges courants

- Penser que sa caméra ou sa box n'intéresse personne.
- Garder le mot de passe d'usine d'un objet connecté.

## À retenir

- Un botnet est fait de machines infectées commandées à distance.
- Changer les mots de passe d'usine et mettre à jour limite l'enrôlement.
