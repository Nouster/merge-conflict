---
mot: "UPDATE"
titre: "Mise à jour"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Le sujet appelle `update` à chaque changement."
    reponse: vrai
    explication: "C'est la notification."
    phrase: "`update` est appelé par le sujet."
  - affirmation: "L'observateur appelle `update` pour changer le sujet."
    reponse: faux
    explication: "C'est le sujet qui l'appelle."
    phrase: "Modifier le sujet dans `update` et boucler sans fin."
---

## Définition

`update` est le nom classique de la **méthode que le sujet appelle** sur ses observateurs.

## Analogie

La sonnette qui prévient les habitants.

## En Java

```java
interface Observer { void update(String state); }
class Screen implements Observer {
    public void update(String state) { System.out.println(state); }   // réaction
}
```

## Pièges courants

- Modifier le sujet dans `update` et boucler sans fin.
- Faire un travail long qui bloque les autres abonnés.

## À retenir

- `update` est appelé par le sujet.
- Il reçoit ou va chercher l'état.
