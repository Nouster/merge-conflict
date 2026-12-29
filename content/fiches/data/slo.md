---
mot: SLO
titre: "SLO (objectif de niveau de service)"
niveau: 3
voir_aussi: [MONITOR, ALERT, KPI]
docs:
  - titre: "OpenSLO – spécification"
    url: https://github.com/OpenSLO/OpenSLO
defis:
  - affirmation: "Un SLO de 99,9 % tolère des échecs."
    reponse: vrai
    explication: "Le budget d'erreur vaut 0,1 %."
    phrase: "Budget d'erreur = 1 moins l'objectif."
  - affirmation: "Un SLO est par définition un contrat signé avec le client."
    reponse: faux
    explication: "C'est le SLA qui engage contractuellement."
    phrase: "Confondre SLO et SLA : le premier est un objectif interne, le second un engagement contractuel."
---

## Définition

Un **SLO** est **un objectif chiffré de qualité de service sur une période** : par exemple 99,9 % de réponses réussies sur 30 jours. La marge restante, le budget d'erreur, guide les décisions de livraison.

## Analogie

Un train « à l'heure 95 % du temps » : on sait ce qui est promis en interne et quand il faut réagir.

## En pratique

```python
objectif = 0.999                 # 99,9 % de succès visés
requetes = 1_000_000
echecs = 400

budget = round(requetes * (1 - objectif))  # échecs tolérés
restant = budget - echecs
print(budget, restant)           # 1000 600
```

## Pièges courants

- Confondre SLO et SLA : le premier est un objectif interne, le second un engagement contractuel.
- Viser 100 % : laisser un budget d'erreur, sinon tout changement devient un risque interdit.

## À retenir

- Objectif mesurable, sur une fenêtre de temps.
- Budget d'erreur = 1 moins l'objectif.
- On alerte sur la vitesse de consommation du budget.
