---
mot: EXPECT
titre: "expect_failures"
niveau: 3
voir_aussi: [VALIDATE]
docs:
  - titre: "Terraform – Tests"
    url: https://developer.hashicorp.com/terraform/language/tests
defis:
  - affirmation: "Avec `expect_failures`, le test réussit quand le contrôle listé passe."
    reponse: faux
    explication: "C'est l'inverse : il réussit si le contrôle échoue."
    phrase: "Croire que expect_failures tolère simplement l'erreur : elle doit avoir lieu."
  - affirmation: "`expect_failures` permet de tester qu'une validation refuse une mauvaise valeur."
    reponse: vrai
    explication: "On donne la valeur interdite et on attend l'échec."
    phrase: "expect_failures : le test attend l'échec."
---

## Définition

**`expect_failures`** liste, dans un test Terraform, les **contrôles qui doivent échouer**. On vérifie ainsi que les garde-fous **refusent** bien ce qu'ils doivent refuser.

## Analogie

Tester une alarme : on provoque de la fumée, et le test est raté si rien ne sonne.

## En pratique

```hcl
run "port_interdit" {
  command = plan
  variables {
    port = 80
  }
  expect_failures = [var.port] # la validation doit refuser
}
```

## Pièges courants

- Croire que expect_failures tolère simplement l'erreur : elle doit avoir lieu.
- Y mettre une ressource quelconque : seuls des objets contrôlables (variable, output, ressource avec condition, check) comptent.

## À retenir

- expect_failures : le test attend l'échec.
- S'écrit dans un bloc `run`.
