---
mot: HORODATAGE
titre: Horodatage
niveau: 3
voir_aussi: [DIAGNOSTIC, LATENCE, TIMEOUT]
docs:
  - titre: RFC 3339 – Date et heure sur Internet
    url: https://www.rfc-editor.org/rfc/rfc3339
defis:
  - affirmation: "L'heure locale suffit pour comparer les journaux de deux serveurs."
    reponse: faux
    explication: "Il faut le même fuseau, souvent UTC."
    phrase: "On compare les journaux de plusieurs serveurs dans le même fuseau, souvent UTC."
  - affirmation: "Un horodatage précis à la milliseconde révèle où le temps se perd."
    reponse: vrai
    explication: "Entre deux lignes de journal."
    phrase: "Un horodatage à la milliseconde montre où le temps se perd."
---

## Définition

L'**horodatage** est la date et l'heure précises d'un événement, notées dans chaque ligne de journal. Pour comparer plusieurs machines, on écrit en **UTC** au format ISO 8601 (`2026-12-10T08:15:02.341Z`), avec des millisecondes.

## Analogie

Le cachet de la poste : il prouve quand la lettre est partie.

## En pratique

```bash
date -u +"%Y-%m-%dT%H:%M:%S.%3NZ"
```

## Pièges courants

- Mélanger des journaux en heure locale et en UTC.
- Oublier les millisecondes et ne plus pouvoir ordonner les événements rapides.

## À retenir

- On compare les journaux de plusieurs serveurs dans le même fuseau, souvent UTC.
- Un horodatage à la milliseconde montre où le temps se perd.
