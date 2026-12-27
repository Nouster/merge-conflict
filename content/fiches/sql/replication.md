---
mot: REPLICATION
titre: REPLICATION
niveau: 3
voir_aussi: ["MASTER", "PROMOTE", "ROLLING"]
docs:
  - titre: "Documentation PostgreSQL – Haute disponibilité"
    url: https://www.postgresql.org/docs/current/high-availability.html
defis:
  - affirmation: "Une réplique est une sauvegarde suffisante : une suppression accidentelle n'y arrive pas."
    reponse: faux
    explication: "La suppression est recopiée sur tous les réplicas."
    phrase: "Une réplication n'est pas une sauvegarde : une suppression accidentelle est recopiée partout."
  - affirmation: "Une lecture sur un réplica peut renvoyer une donnée légèrement en retard."
    reponse: vrai
    explication: "Le réplica suit le primaire avec un petit décalage."
    phrase: "Un réplica peut être en retard : une lecture peut renvoyer une donnée un peu ancienne."
---

## Définition

La **réplication** est la **copie continue d'une base vers d'autres serveurs** (réplicas). Elle améliore la disponibilité et permet de répartir les lectures.

## Analogie

Un double des clés d'un immeuble : si l'on perd une clé, on ouvre avec l'autre, mais un changement de serrure est copié sur les deux.

## En pratique

```text
Primaire (écritures) --copie continue--> Réplica 1 (lectures)
                      --copie continue--> Réplica 2 (secours)
```

## Pièges courants

- Prendre une réplique pour une sauvegarde : une suppression accidentelle est recopiée partout.
- Lire sur un réplica en croyant la donnée toujours à jour : le décalage est réel.

## À retenir

- Une réplication n'est pas une sauvegarde : une suppression accidentelle est recopiée partout.
- Un réplica peut être en retard : une lecture peut renvoyer une donnée un peu ancienne.
- Copie continue vers d'autres serveurs.
- Ce n'est pas une sauvegarde.
