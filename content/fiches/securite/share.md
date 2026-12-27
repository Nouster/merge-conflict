---
mot: SHARE
titre: "Partage"
niveau: 1
voir_aussi: [ACCESS, DATA, LINK]
docs:
  - titre: CNIL – Les grands principes de la protection des données
    url: https://www.cnil.fr/fr/passer-laction/les-grands-principes-de-la-protection-des-donnees
defis:
  - affirmation: "Un lien public reste connu des seules personnes à qui on l'a envoyé."
    reponse: faux
    explication: "Il peut être transféré librement."
    phrase: "On partage avec des personnes nommées et le moins de droits possible."
  - affirmation: "Donner la lecture seule limite les risques."
    reponse: vrai
    explication: "Le destinataire ne peut pas modifier."
    phrase: "Les partages se revoient et se retirent."
---

## Définition

**Share** (partager) consiste à **donner à d'autres l'accès** à un fichier ou une information. On partage avec les bonnes personnes, le minimum de droits, et pour une durée limitée.

## Analogie

Prêter une clé : on choisit à qui, et on la récupère.

## En pratique

```yaml
partage:
  destinataires: [equipe-compta]
  droit: lecture          # pas d'écriture sans besoin
  expiration: 2027-01-31
```

## Pièges courants

- Choisir « toute personne disposant du lien » par facilité.
- Ne jamais retirer les anciens partages.

## À retenir

- On partage avec des personnes nommées et le moins de droits possible.
- Les partages se revoient et se retirent.
