---
mot: PROACTOR
titre: Proactor
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Proactor
  url: https://en.wikipedia.org/wiki/Proactor_pattern
defis:
- affirmation: Avec Proactor, le gestionnaire est appelé une fois l'opération terminée.
  reponse: vrai
  explication: On est prévenu quand l'opération est finie.
  phrase: On est prévenu quand l'opération est finie.
- affirmation: Proactor prévient seulement que la lecture est possible, sans la faire.
  reponse: faux
  explication: Proactor signale une opération terminée, Reactor une opération possible.
  phrase: 'Confondre avec Reactor : Proactor signale une opération terminée, Reactor une opération possible.'
---

## Définition

Le Proactor **lance des opérations d'entrée-sortie asynchrones et traite leur fin par un gestionnaire**. Le thread ne reste pas bloqué pendant que le système fait la lecture ou l'écriture.

## Analogie

Déposer son linge au pressing et être appelé quand il est lavé.

## En pratique

```text
app     : read(fichier, onDone)   # lance et rend la main
système : lit les données
système : signale la fin
gestion : onDone(données)
```

## Pièges courants

- Confondre avec Reactor : Proactor signale une opération terminée, Reactor une opération possible.
- Bloquer dans le gestionnaire de fin : y faire un travail court ou le déléguer.

## À retenir

- On est prévenu quand l'opération est finie.
- L'entrée-sortie est asynchrone.
