---
mot: THEN
titre: "Étape Then (BDD)"
niveau: 2
voir_aussi: ["SUITE", "DISABLED"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Dans Given-When-Then, Then vérifie le résultat."
    reponse: vrai
    explication: "C'est la dernière étape de vérification."
    phrase: "Vérifie après l'action"
  - affirmation: "Then prépare les données avant le test."
    reponse: faux
    explication: "Ce rôle revient à Given."
    phrase: "Given prépare, When agit"
---

## Définition

**Then** est la dernière étape d'un test : elle vérifie que le résultat correspond à ce qui était attendu.

## Analogie

Comme goûter le plat une fois cuit pour vérifier la recette.

## En Java

```java
@Test
void virementDebiteLeCompte() {
    // Then : le solde doit valoir 80 euros
    assertEquals(80, compte.getSolde());
}
```

## Pièges courants

- Y lancer l'action : elle va dans `When`, `Then` vérifie.
- Tout vérifier d'un coup : on ne sait plus ce qui a échoué.

## À retenir

- Vérifie après l'action
- Given prépare, When agit
