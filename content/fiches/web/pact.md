---
mot: PACT
titre: Test de contrat
niveau: 2
voir_aussi: [STUB, SERVERS]
docs:
  - titre: Documentation officielle
    url: https://docs.pact.io/
defis:
  - reponse: vrai
    affirmation: "Le test de contrat vérifie les attentes d'un consommateur côté fournisseur."
    explication: "C'est la vérification des attentes, côté fournisseur."
    phrase: "Le test de contrat vérifie les attentes d'un consommateur côté fournisseur."
  - reponse: faux
    affirmation: "Le test de contrat remplace tous les tests de bout en bout."
    explication: "Un test de contrat ne remplace pas les tests de bout en bout."
    phrase: "Un test de contrat ne remplace pas les tests de bout en bout."
---

## Définition

**Pact** est une méthode de test de contrat : le consommateur d'une API écrit ses attentes, et le fournisseur vérifie que son code les respecte. Les deux équipes peuvent ainsi valider leurs changements séparément.

## Analogie

C'est une liste de courses signée : le magasin doit prouver qu'il livre bien ce qui est écrit.

## En pratique

```json
{
  "consumer": "front",
  "provider": "catalogue"
}
```

## Pièges courants

- Un test de contrat ne remplace pas les tests de bout en bout.
- Un contrat trop précis bloque des évolutions du fournisseur qui n'ont rien de cassant.

## À retenir

- Le test de contrat vérifie les attentes d'un consommateur côté fournisseur.
- Pact existe dans plusieurs langages.
