---
mot: VENDREDI
titre: Pas de mise en prod le vendredi
niveau: 1
voir_aussi: [DEPLOIEMENT, FREEZE, PRODUCTION]
docs:
  - titre: Charity Majors – Friday deploy freezes are exactly like murdering puppies
    url: https://charity.wtf/2019/05/01/friday-deploy-freezes-are-exactly-like-murdering-puppies/
defis:
  - affirmation: "Ne pas livrer le vendredi rend le code plus fiable."
    reponse: faux
    explication: "Le code est le même ; on recule seulement le risque."
    phrase: "Elle recule le risque sans rendre le code plus fiable."
  - affirmation: "La règle vise à ne pas réparer une panne pendant le week-end."
    reponse: vrai
    explication: "Moins de monde est disponible."
    phrase: "La règle évite de réparer une panne pendant le week-end."
---

## Définition

« **Pas de mise en prod le vendredi** » est une règle répandue : si la livraison casse, il faudra réparer pendant le **week-end**, avec moins de monde. D'autres équipes préfèrent rendre leurs livraisons assez sûres pour livrer n'importe quel jour.

## Analogie

On ne part pas en randonnée en fin d'après-midi : si on se perd, il fera nuit.

## En pratique

```bash
# refuser une mise en ligne le vendredi (5) dans un script
if [ "$(date +%u)" -eq 5 ]; then echo "Pas aujourd'hui"; exit 1; fi
```

## Pièges courants

- Tout entasser le jeudi : la livraison devient énorme et risquée.
- Croire que la règle remplace de bons tests et un retour arrière facile.

## À retenir

- La règle évite de réparer une panne pendant le week-end.
- Elle recule le risque sans rendre le code plus fiable.
