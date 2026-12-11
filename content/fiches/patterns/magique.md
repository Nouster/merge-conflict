---
mot: MAGIQUE
titre: Nombre magique
niveau: 1
voir_aussi: [LISIBLE, DUPLICATION]
docs:
  - titre: Wikipédia – Nombre magique (programmation)
    url: https://fr.wikipedia.org/wiki/Nombre_magique_(programmation)
defis:
  - affirmation: "`0` et `1` sont toujours des nombres magiques."
    reponse: faux
    explication: "Dans `i = 0` ou `n + 1`, leur sens est évident."
    phrase: "Nommer chaque `0` ou `1` évident : ça n'aide pas."
  - affirmation: "Remplacer un nombre magique par une constante nommée rend le code lisible."
    reponse: vrai
    explication: "Et on le change en un seul endroit."
    phrase: "Une constante nommée rend la valeur lisible."
---

## Définition

Un nombre **magique** est une valeur écrite **en dur**, sans nom : `0.196`, `86400`. Le lecteur ne sait pas d'où elle vient, et si elle change il faut la retrouver partout. On lui donne un **nom** avec une constante.

## Analogie

Un post-it avec juste « 4821 » : code de porte ? de carte ? Personne ne sait.

## En Java

```java
class Duree {
    static final int SECONDES_PAR_JOUR = 86_400;   // au lieu d'un 86400 sans nom

    static int jours(int secondes) {
        return secondes / SECONDES_PAR_JOUR;
    }
}
```

## Pièges courants

- Laisser la même valeur sans nom à plusieurs endroits : on en oubliera une.
- Nommer chaque `0` ou `1` évident : ça n'aide pas.

## À retenir

- Une constante nommée rend la valeur lisible.
- Une constante se change en un seul endroit.
