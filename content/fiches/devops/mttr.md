---
mot: MTTR
titre: MTTR
niveau: 3
voir_aussi: [DORA, INCIDENT, ROLLBACK]
docs:
  - titre: DORA – The four keys
    url: https://dora.dev/guides/dora-metrics-four-keys/
defis:
  - affirmation: "Le MTTR mesure le temps entre deux pannes."
    reponse: faux
    explication: "Il mesure le temps pour rétablir le service."
    phrase: "Le MTTR mesure le temps pour rétablir le service."
  - affirmation: "Un retour arrière rapide fait baisser le MTTR."
    reponse: vrai
    explication: "On rétablit avant de comprendre."
    phrase: "Un retour arrière rapide fait baisser le MTTR."
---

## Définition

Le **MTTR** (Mean Time To Restore) est le **temps moyen pour rétablir** le service après une panne. Ancienne métrique DORA, il y a été remplacé par le temps de reprise après un déploiement raté.

## Analogie

Le temps moyen d'un dépanneur pour remettre une voiture en route.

## En pratique

```bash
# durée d'un incident en minutes, à partir des heures notées
debut=$(date -d "2026-12-08 14:02" +%s); fin=$(date -d "2026-12-08 14:39" +%s)
echo $(( (fin - debut) / 60 ))
```

## Pièges courants

- Le confondre avec le temps entre deux pannes (MTBF).
- Ne pas noter les heures pendant l'incident.

## À retenir

- Le MTTR mesure le temps pour rétablir le service.
- Un retour arrière rapide fait baisser le MTTR.
