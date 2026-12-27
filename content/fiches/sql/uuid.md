---
mot: UUID
titre: UUID
niveau: 2
voir_aussi: [SERIAL, PRIMARY]
docs:
  - titre: Documentation PostgreSQL – Types UUID
    url: https://www.postgresql.org/docs/current/datatype-uuid.html
defis:
  - affirmation: "Un UUID est un petit entier qui s'incrémente."
    reponse: faux
    explication: "Il est tiré au hasard, sans compteur central."
    phrase: "Identifiant de 128 bits, unique sans compteur central."
  - affirmation: "Un UUID peut être généré par chaque application sans consulter la base."
    reponse: vrai
    explication: "Pas besoin de compteur central."
    phrase: "Pas besoin de compteur central."
---

## Définition

Un **UUID** est un identifiant de 128 bits, presque certainement unique, sans compteur central. Chaque application peut en créer un sans demander à la base, ce qui évite les conflits entre plusieurs bases.

## Analogie

C'est un numéro de série très long tiré au hasard : deux fabricants peuvent en tirer sans se concerter. L'analogie ne garantit pas l'unicité à 100 %, mais la probabilité de collision est négligeable.

## En pratique

```text
-- PostgreSQL 13 et plus : gen_random_uuid() est intégré
CREATE TABLE commande (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  total NUMERIC(10,2)
);
INSERT INTO commande (total) VALUES (30.00);
```

## Pièges courants

- Supposer que les UUID se suivent : ils sont aléatoires, donc l'ordre n'a pas de sens.
- Les stocker en texte alors que le type `UUID` est plus compact.

## À retenir

- UUID = 128 bits, sans compteur central.
- Utile quand plusieurs systèmes créent des identifiants.
- Moins lisible qu'un entier, mais plus portable.
- Identifiant de 128 bits, unique sans compteur central.
- Pas besoin de compteur central.
