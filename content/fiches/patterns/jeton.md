---
mot: JETON
titre: Jeton (token)
niveau: 3
voir_aussi: [INTERPRETE, REGLE, OPERANDE]
docs:
  - titre: Wikipédia – Analyse lexicale
    url: https://fr.wikipedia.org/wiki/Analyse_lexicale
defis:
  - affirmation: "Un interprète lit directement chaque caractère comme une règle de grammaire."
    reponse: faux
    explication: "Il découpe d'abord le texte en jetons."
    phrase: "On découpe d'abord le texte en jetons."
  - affirmation: "`2 + 13` donne trois jetons : un nombre, un opérateur, un nombre."
    reponse: vrai
    explication: "`13` forme un seul jeton."
    phrase: "`2 + 13` donne trois jetons."
---

## Définition

Un **jeton** (*token*) est un **morceau de texte qui a un sens** : un nombre, un opérateur, un nom. Avant d'interpréter `2 + 13`, on **découpe** le texte en jetons (analyse lexicale), puis on construit l'arbre à partir d'eux.

## Analogie

Lire une phrase : on repère d'abord les mots, puis on comprend la phrase.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Lexeur {
    static List<String> jetons(String texte) {
        List<String> res = new ArrayList<>();
        int i = 0;
        while (i < texte.length()) {
            char c = texte.charAt(i);
            if (Character.isDigit(c)) {
                int debut = i;
                while (i < texte.length() && Character.isDigit(texte.charAt(i))) i++;
                res.add(texte.substring(debut, i));   // « 13 » : un seul jeton
            } else {
                if (c != ' ') res.add(String.valueOf(c));
                i++;
            }
        }
        return res;   // "2 + 13" → [2, +, 13]
    }
}
```

## Pièges courants

- Couper `13` en deux jetons `1` et `3`.
- Mélanger découpage en jetons et calcul dans la même boucle.

## À retenir

- On découpe d'abord le texte en jetons.
- `2 + 13` donne trois jetons.
