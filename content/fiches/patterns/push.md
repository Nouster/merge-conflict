---
mot: "PUSH"
titre: "Envoi direct"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "En mode push, l'observateur reçoit la valeur en paramètre."
    reponse: vrai
    explication: "Sans la demander."
    phrase: "Le sujet envoie tout."
  - affirmation: "En mode push, l'observateur interroge le sujet."
    reponse: faux
    explication: "C'est le mode pull."
    phrase: "Envoyer d'énormes données dont personne n'a besoin."
---

## Définition

En mode **push**, le sujet **envoie les données** avec la notification.

## Analogie

Le journal livré à domicile.

## En Java

```java
interface Observer { void update(int temperature); }   // la donnée est poussée
class Station {
    void change(Observer o) { o.update(21); }
}
```

## Pièges courants

- Envoyer d'énormes données dont personne n'a besoin.
- Changer la signature à chaque nouvel abonné.

## À retenir

- Le sujet envoie tout.
- L'observateur reste simple.
