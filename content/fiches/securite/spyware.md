---
mot: SPYWARE
titre: Logiciel espion
niveau: 1
voir_aussi: [MALWARE, TROJAN, MOTDEPASSE]
docs:
  - titre: Cybermalveillance.gouv.fr – Virus et logiciels malveillants
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un logiciel espion affiche des publicités pour se faire repérer."
    reponse: faux
    explication: "Il cherche au contraire à rester invisible."
    phrase: "Un logiciel espion cherche à rester invisible."
  - affirmation: "Un enregistreur de frappe est une forme de logiciel espion."
    reponse: vrai
    explication: "Il note les touches tapées."
    phrase: "Un enregistreur de frappe est un logiciel espion."
---

## Définition

Un **logiciel espion** (spyware) **observe** en cachette : touches tapées, écran, micro, position, messages. Il envoie ce qu'il collecte à un tiers. Il cherche à rester **invisible** le plus longtemps possible.

## Analogie

Un micro caché dans un bureau.

## En pratique

```bash
# Repérer les connexions réseau sortantes d'un poste
ss -tunp | grep ESTAB
```

## Pièges courants

- Laisser quelqu'un d'autre manipuler son téléphone déverrouillé.
- Accepter toutes les autorisations d'une appli (micro, SMS, contacts) sans les lire.

## À retenir

- Un logiciel espion cherche à rester invisible.
- Un enregistreur de frappe est un logiciel espion.
