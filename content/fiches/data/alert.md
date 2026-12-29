---
mot: ALERT
titre: "Alerte"
niveau: 3
voir_aussi: [MONITOR, DRIFT, SLO]
docs:
  - titre: "Prometheus – Alerting rules"
    url: https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/
defis:
  - affirmation: "La clause for évite d'alerter sur un pic passager."
    reponse: vrai
    explication: "La condition doit durer avant que l'alerte parte."
    phrase: "La condition doit rester vraie pendant la durée for avant que l'alerte se déclenche."
  - affirmation: "Plus il y a d'alertes, mieux le service est surveillé."
    reponse: faux
    explication: "Le bruit fait ignorer les vraies pannes."
    phrase: "Alerter sur tout : l'astreinte finit par ignorer le bruit, n'alertez que sur ce qui demande une action."
---

## Définition

Une **alerte** est **un signal envoyé quand une condition surveillée appelle une action**. La condition doit rester vraie pendant la durée for avant que l'alerte se déclenche.

## Analogie

Un détecteur de fumée : utile s'il sonne pour un feu, débranché s'il sonne pour du pain grillé.

## En pratique

```python
def alerter(valeurs_psi, seuil=0.2, duree=3):
    recents = valeurs_psi[-duree:]
    # alerte seulement si la dérive persiste
    return len(recents) == duree and min(recents) > seuil

print(alerter([0.1, 0.3, 0.25, 0.4]))
```

## Pièges courants

- Alerter sur tout : l'astreinte finit par ignorer le bruit, n'alertez que sur ce qui demande une action.
- Ne rien dire quand la métrique disparaît : ajoutez une alerte sur l'absence de données.

## À retenir

- Actionnable avant tout.
- La durée filtre les pics.
