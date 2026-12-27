---
mot: JITTER
titre: "Gigue réseau"
niveau: 3
voir_aussi: [THROTTLE, METRICS]
docs:
  - titre: "MDN – Glossaire : Jitter"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Jitter
defis:
  - affirmation: "La gigue et la latence désignent la même mesure."
    reponse: faux
    explication: "La latence est le délai ; la gigue est la variation de ce délai."
    phrase: "Confondre gigue et latence : la latence mesure le délai, la gigue sa variation."
  - affirmation: "Un tampon de réception absorbe la gigue au prix d'un peu de retard."
    reponse: vrai
    explication: "Il retarde légèrement la lecture pour lisser les paquets en retard."
    phrase: "Un tampon de réception absorbe la gigue au prix d'un peu de retard."
---

## Définition

La **gigue** (jitter) est la variation du délai entre des paquets successifs. Un réseau peut avoir un délai moyen correct et pourtant une gigue élevée, ce qui hache la voix ou la vidéo.

## Analogie

Un bus qui passe toutes les 10 minutes en moyenne, mais tantôt après 2 minutes, tantôt après 25 : le trajet est imprévisible.

## En pratique

```bash
ping -c 4 example.com
# time=20.1 ms, time=85.4 ms, time=31.0 ms, time=24.7 ms
```

## Pièges courants

- Croire qu'un délai moyen faible suffit : une gigue élevée reste gênante pour la voix.
- Confondre gigue et latence : la latence mesure le délai, la gigue sa variation.

## À retenir

- La gigue mesure la variation du délai, pas le délai.
- Un tampon de réception absorbe la gigue au prix d'un peu de retard.
