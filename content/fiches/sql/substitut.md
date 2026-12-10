---
mot: SUBSTITUT
titre: Clé de substitution
niveau: 2
voir_aussi: [NATURELLE, AUTOINCREMENT, ROWID]
docs:
  - titre: Wikipédia – Clé artificielle
    url: https://fr.wikipedia.org/wiki/Cl%C3%A9_artificielle
defis:
  - affirmation: "Une clé de substitution doit avoir un sens pour l'utilisateur."
    reponse: faux
    explication: "Elle n'en a aucun : c'est un numéro."
    phrase: "Une clé de substitution n'a aucun sens métier."
  - affirmation: "Une clé de substitution ne change jamais, même si le client change d'e-mail."
    reponse: vrai
    explication: "Elle ne dépend d'aucune donnée."
    phrase: "Une clé de substitution ne change jamais."
---

## Définition

Une **clé de substitution** (ou clé artificielle) est un identifiant **inventé par la base**, souvent un entier qui augmente, **sans signification**. Elle remplace une clé naturelle fragile.

## Analogie

Le numéro de ticket au guichet : il n'a aucun sens, mais il désigne une seule personne.

## En pratique

```sql
CREATE TABLE client (
  id INTEGER PRIMARY KEY,        -- clé de substitution
  email TEXT NOT NULL UNIQUE     -- clé naturelle, gardée unique
);
INSERT INTO client (email) VALUES ('ada@ex.fr');
UPDATE client SET email = 'ada@nouveau.fr' WHERE id = 1;   -- l'id ne bouge pas
```

## Pièges courants

- Montrer l'identifiant aux utilisateurs comme un numéro de dossier : il finit par prendre un sens.
- Oublier la contrainte `UNIQUE` sur la clé naturelle : les doublons reviennent.

## À retenir

- Une clé de substitution n'a aucun sens métier.
- Une clé de substitution ne change jamais.
