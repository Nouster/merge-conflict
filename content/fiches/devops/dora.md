---
mot: DORA
titre: Métriques DORA
niveau: 2
voir_aussi: [LEADTIME]
docs:
  - titre: DORA – The four keys
    url: https://dora.dev/guides/dora-metrics-four-keys/
defis:
  - affirmation: "Les métriques DORA mesurent la vitesse sans s'occuper de la stabilité."
    reponse: faux
    explication: "Deux mesurent la vitesse, deux la stabilité."
    phrase: "Deux mesures pour la vitesse, deux pour la stabilité."
  - affirmation: "Le livre « Accelerate » (2018) présente ces travaux."
    reponse: vrai
    explication: "Nicole Forsgren, Jez Humble, Gene Kim."
    phrase: "Le livre « Accelerate » (2018) présente ces travaux."
---

## Définition

**DevOps Research and Assessment** mesure la livraison logicielle : fréquence de déploiement, délai des changements, taux d'échec, temps de rétablissement et taux de reprise des déploiements (cinq mesures, contre quatre à l'origine).

## Analogie

Le bulletin d'une équipe de relais : vitesse des passages et nombre de témoins tombés.

## En pratique

```json
{
  "frequence_deploiement": "plusieurs par jour",
  "delai_mise_en_prod": "moins d'un jour",
  "taux_echec_changements": "5 %",
  "temps_retablissement": "moins d'une heure"
}
```

## Pièges courants

- S'en servir pour comparer des personnes : elles mesurent une équipe.
- Améliorer la vitesse en sacrifiant la stabilité.

## À retenir

- Deux mesures pour la vitesse, deux pour la stabilité.
- Le livre « Accelerate » (2018) présente ces travaux.
