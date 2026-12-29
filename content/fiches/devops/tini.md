---
mot: TINI
titre: TINI
niveau: 2
voir_aussi: []
docs:
- titre: github.com
  url: https://github.com/krallin/tini
defis:
- affirmation: Init minimal.
  reponse: vrai
  explication: tini est un processus init minimal qui relaie les signaux et ramasse les processus zombies..
  phrase: Init minimal.
- affirmation: 'Bonne idée : lancer l''application par un shell.'
  reponse: faux
  explication: Le signal d'arrêt peut ne pas arriver.
  phrase: 'Lancer l''application par un shell : le signal d''arrêt peut ne pas arriver.'
---

## Définition

**tini** est un processus init minimal qui relaie les signaux et ramasse les processus zombies.

## Analogie

Un concierge qui transmet le courrier et vide les boîtes abandonnées.

## En pratique

```dockerfile
ENTRYPOINT ["/sbin/tini", "--", "node", "app.js"] # tini devient le PID 1
```

## Pièges courants

- Lancer l'application par un shell : le signal d'arrêt peut ne pas arriver.
- L'ajouter en double avec `--init` : un seul suffit.

## À retenir

- Init minimal.
- Relaie les signaux.
