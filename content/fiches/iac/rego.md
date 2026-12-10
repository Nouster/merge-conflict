---
mot: REGO
titre: Rego
niveau: 3
voir_aussi: [OPA, CONFTEST, POLICY]
docs:
  - titre: Documentation d'OPA – Le langage Rego
    url: https://www.openpolicyagent.org/docs/latest/policy-language/
defis:
  - affirmation: "En Rego, les lignes d'une règle s'exécutent comme un script."
    reponse: faux
    explication: "Ce sont des conditions qui doivent toutes être vraies."
    phrase: "Lire Rego comme un langage impératif : l'ordre des lignes ne compte pas."
  - affirmation: "Une règle Rego peut produire un message d'erreur pour chaque ressource fautive."
    reponse: vrai
    explication: "Un ensemble de messages."
    phrase: "Elle peut produire un message par ressource fautive."
---

## Définition

**Rego** est le langage **déclaratif** des règles d'OPA. Une règle est vraie si **toutes ses lignes** le sont ; Rego cherche toutes les combinaisons qui marchent. `deny contains msg if { … }` produit un message pour chaque ressource qui viole la règle.

## Analogie

Un filtre de recherche avancé : « toutes les ressources dont le type est bucket et qui sont publiques ».

## En pratique

```bash
cat > regles/bucket.rego <<'REGO'
package terraform

deny contains msg if {
  r := input.resource_changes[_]
  r.type == "aws_s3_bucket_acl"
  r.change.after.acl == "public-read"
  msg := sprintf("%s est public", [r.address])
}
REGO
```

## Pièges courants

- Lire Rego comme un langage impératif : l'ordre des lignes ne compte pas.
- Écrire une règle sans tests `opa test` : une faute de nom de champ la rend toujours fausse.

## À retenir

- Une règle Rego est vraie si toutes ses conditions le sont.
- Elle peut produire un message par ressource fautive.
