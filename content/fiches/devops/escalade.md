---
mot: ESCALADE
titre: Escalade
niveau: 3
voir_aussi: [ASTREINTE, ACK, PRIORITE]
docs:
  - titre: PagerDuty – Escalation policies
    url: https://support.pagerduty.com/main/docs/escalation-policies
defis:
  - affirmation: "Escalader, c'est avouer qu'on a échoué."
    reponse: faux
    explication: "C'est demander de l'aide à temps."
    phrase: "Escalader, c'est demander de l'aide à temps."
  - affirmation: "Sans accusé de réception, l'alerte passe à la personne suivante."
    reponse: vrai
    explication: "Après un délai fixé."
    phrase: "Sans accusé de réception, l'alerte passe à la personne suivante."
---

## Définition

L'**escalade** fait **monter** une alerte ou un incident vers un autre niveau : la personne suivante si personne ne répond, un expert ou un responsable si on ne s'en sort pas.

## Analogie

Un ballon de rugby qu'on passe en arrière quand on est bloqué.

## En pratique

```yaml
# politique d'escalade (exemple)
niveaux:
  - qui: astreinte-principale
    delai_minutes: 15
  - qui: astreinte-secours
    delai_minutes: 15
  - qui: responsable-equipe
```

## Pièges courants

- Attendre une heure avant de demander de l'aide.
- Une politique jamais testée, avec des numéros périmés.

## À retenir

- Sans accusé de réception, l'alerte passe à la personne suivante.
- Escalader, c'est demander de l'aide à temps.
