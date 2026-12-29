---
mot: JMETER
titre: Jmeter
niveau: 1
voir_aussi: []
docs:
- titre: jmeter.apache.org
  url: https://jmeter.apache.org/usermanual/get-started.html
defis:
- affirmation: Tests de charge.
  reponse: vrai
  explication: JMeter simule des utilisateurs pour mesurer le comportement sous charge..
  phrase: Tests de charge.
- affirmation: 'Bonne idée : lancer un gros tir depuis l''interface graphique.'
  reponse: faux
  explication: Elle fausse les mesures.
  phrase: 'Lancer un gros tir depuis l''interface graphique : elle fausse les mesures.'
---

## Définition

**JMeter** simule des utilisateurs pour mesurer le comportement sous charge.

## Analogie

Envoyer une foule test dans un magasin avant l'ouverture.

## En pratique

```bash
jmeter -n -t plan.jmx -l res.jtl # sans interface graphique
```

## Pièges courants

- Lancer un gros tir depuis l'interface graphique : elle fausse les mesures.
- Tirer sur la production sans prévenir : préférer un environnement dédié.

## À retenir

- Tests de charge.
- Mode `-n` pour exécuter.
