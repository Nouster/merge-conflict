---
mot: MATCHER
titre: "Matcher"
niveau: 2
voir_aussi: ["HAMCREST", "CAPTOR"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "argThat permet de vérifier un argument avec une condition."
    reponse: vrai
    explication: "Elle accepte un lambda qui renvoie vrai ou faux."
    phrase: "Un matcher exprime une condition, pas une valeur exacte"
  - affirmation: "Un matcher n'accepte que des valeurs égales à l'attendu."
    reponse: faux
    explication: "Il peut décrire une condition plus large qu'une égalité."
    phrase: "Un matcher exprime une condition, pas une valeur exacte"
---

## Définition

Objet qui décrit une **condition** à vérifier sur une valeur, pour rendre une vérification plus lisible. Il est réutilisable et combinable.

## Analogie

Un filtre à café qui ne laisse passer que ce qu'on a défini.

## En Java

```java
void test() {
    verify(repo).save(argThat(c -> c.getNom() != null)); // condition sur l'argument
}
```

## Pièges courants

- Écrire une valeur brute à côté d'un matcher : Mockito exige des matchers partout.
- Mettre `any()` partout : le test n'examine plus les arguments.

## À retenir

- Un matcher exprime une condition, pas une valeur exacte
- any() et argThat() viennent de Mockito
