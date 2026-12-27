---
mot: FAILFAST
titre: "Arrêt au premier échec"
niveau: 3
voir_aussi: [THROTTLING]
docs:
  - titre: "Fail-fast (Wikipédia)"
    url: https://en.wikipedia.org/wiki/Fail-fast
defis:
  - affirmation: "Le fail fast signale une erreur dès sa détection, sans poursuivre avec des données invalides."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Le fail fast signale une erreur dès sa détection, sans poursuivre avec des données invalides."
    phrase: "Le fail fast signale une erreur dès sa détection, sans poursuivre avec des données invalides."
  - affirmation: "Le fail fast consiste à ignorer les erreurs pour que l'application continue."
    reponse: faux
    explication: "C'est le contraire : on arrête dès l'erreur pour ne pas propager des données invalides."
    phrase: "Attraper toutes les erreurs pour les ignorer : une erreur silencieuse produit des résultats faux plus tard."
---

## Définition

Le **fail fast** consiste à arrêter immédiatement dès qu'une erreur est détectée, plutôt que de continuer avec des données invalides. Le programme signale l'erreur au plus tôt, au plus près de sa cause.

## Analogie

Un contrôle de billets à l'entrée du train, pas au terminus une fois le trajet fait.

## En pratique

```javascript
function calculerTotal(panier) {
  if (!Array.isArray(panier)) throw new TypeError("panier doit être un tableau");
  return panier.reduce((somme, article) => somme + article.prix, 0);
}
```

## Pièges courants

- Attraper toutes les erreurs pour les ignorer : une erreur silencieuse produit des résultats faux plus tard.
- Croire que le fail fast ralentit l'appli : il évite surtout des traitements inutiles sur des données invalides.

## À retenir

- Le fail fast signale une erreur dès sa détection, sans poursuivre avec des données invalides.
- Une validation des entrées en début de fonction est une application courante du fail fast.
