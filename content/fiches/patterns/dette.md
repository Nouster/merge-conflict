---
mot: DETTE
titre: Dette technique
niveau: 1
voir_aussi: [DUPLICATION, LISIBLE, ANTIPATTERN]
docs:
  - titre: Wikipédia – Dette technique
    url: https://fr.wikipedia.org/wiki/Dette_technique
defis:
  - affirmation: "La dette technique disparaît toute seule avec le temps."
    reponse: faux
    explication: "Elle grossit : chaque ajout coûte plus cher."
    phrase: "La dette technique grossit si on ne la rembourse pas."
  - affirmation: "Prendre un raccourci volontaire peut être un bon choix s'il est noté et remboursé."
    reponse: vrai
    explication: "Comme un emprunt."
    phrase: "Un raccourci volontaire se note, pour être remboursé."
---

## Définition

La **dette technique**, ce sont les **raccourcis** pris aujourd'hui (code copié, tests sautés, conception bâclée) qui rendent **chaque changement plus lent** demain. Comme un emprunt, on paie des « intérêts » tant qu'on ne la rembourse pas.

## Analogie

Ne jamais ranger sa chambre : chaque jour, retrouver une chose prend un peu plus de temps.

## En Java

```java
class Facture {
    // TODO dette : la TVA est codée en dur, à sortir en configuration
    // (raccourci noté, pour pouvoir le rembourser plus tard)
    static double ttc(double ht) { return ht * 1.2; }
}
```

## Pièges courants

- Ignorer la dette : elle grossit et ralentit chaque nouvelle fonctionnalité.
- Prendre des raccourcis sans les noter : on ne saura plus quoi rembourser.

## À retenir

- La dette technique grossit si on ne la rembourse pas.
- Un raccourci volontaire se note, pour être remboursé.
