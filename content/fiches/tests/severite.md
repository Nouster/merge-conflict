---
mot: SEVERITE
titre: Sévérité d'une alerte
niveau: 3
voir_aussi: [SONAR, HOTSPOT, GATE]
docs:
  - titre: SonarQube – Issues
    url: https://docs.sonarsource.com/sonarqube-server/latest/user-guide/issues/introduction/
defis:
  - affirmation: "Toutes les alertes d'un analyseur se valent."
    reponse: faux
    explication: "Une sévérité les classe du bloquant au mineur."
    phrase: "Une sévérité classe les alertes du bloquant au mineur."
  - affirmation: "Trop d'alertes mineures noient les alertes importantes."
    reponse: vrai
    explication: "On règle les outils."
    phrase: "Trop d'alertes mineures noient les importantes."
---

## Définition

La **sévérité** classe une alerte d'analyse par **gravité** : bloquante, critique, majeure, mineure, info. Elle aide à traiter d'abord ce qui compte : un `null` probable avant une ligne trop longue.

## Analogie

Le tri aux urgences : on soigne d'abord les cas graves.

## En pratique

```bash
# Ne faire échouer la construction que pour les alertes graves (exemple avec SpotBugs)
mvn spotbugs:check -Dspotbugs.threshold=High
```

## Pièges courants

- Traiter toutes les alertes au même niveau.
- Laisser des milliers d'alertes mineures : plus personne ne regarde.

## À retenir

- Une sévérité classe les alertes du bloquant au mineur.
- Trop d'alertes mineures noient les importantes.
