---
mot: FREQUENCE
titre: Fréquence de déploiement
niveau: 2
voir_aussi: [DORA, LEADTIME, DEPLOIEMENT]
docs:
  - titre: DORA – The four keys
    url: https://dora.dev/guides/dora-metrics-four-keys/
defis:
  - affirmation: "Déployer moins souvent rend chaque déploiement plus sûr."
    reponse: faux
    explication: "Chaque déploiement devient plus gros et plus risqué."
    phrase: "Moins souvent, c'est plus gros et plus risqué."
  - affirmation: "Les équipes d'élite déploient à la demande, plusieurs fois par jour."
    reponse: vrai
    explication: "Selon les rapports DORA."
    phrase: "Les équipes d'élite déploient à la demande, plusieurs fois par jour."
---

## Définition

La **fréquence de déploiement** compte **combien de fois** une équipe met en production sur une période. Plus elle est haute, plus chaque livraison est **petite** et facile à comprendre.

## Analogie

Faire la vaisselle après chaque repas plutôt qu'une fois par semaine.

## En pratique

```bash
# nombre de mises en prod sur 30 jours
git tag --list 'v*' --format='%(creatordate:short)' | awk -v d="$(date -d '-30 days' +%F)" '$1 >= d' | wc -l
```

## Pièges courants

- Déployer rarement « par prudence » : chaque livraison devient énorme.
- Compter les déploiements ratés comme des déploiements réussis.

## À retenir

- Les équipes d'élite déploient à la demande, plusieurs fois par jour.
- Moins souvent, c'est plus gros et plus risqué.
