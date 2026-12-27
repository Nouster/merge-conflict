---
mot: MASK
titre: MASK
niveau: 2
voir_aussi: [SECRET, ENCRYPTION, GRANT]
docs:
  - titre: Documentation SQL Server – Masquage dynamique des données
    url: https://learn.microsoft.com/en-us/sql/relational-databases/security/dynamic-data-masking
defis:
  - affirmation: "Le masquage chiffre la donnée dans la table."
    reponse: faux
    explication: "Il la laisse en clair ; seul l'affichage est filtré pour les utilisateurs concernés."
    phrase: "Croire qu'un masque en application suffit : une requête SQL directe peut lire la donnée complète."
  - affirmation: "Le masquage cache, il ne chiffre pas."
    reponse: vrai
    explication: "La donnée reste en base ; seule la version affichée change."
    phrase: "Le masquage cache, il ne chiffre pas."
---

## Définition

Le **masquage** cache une partie d'une donnée sensible, comme un numéro de carte, aux utilisateurs qui n'en ont pas besoin. Ce n'est pas un chiffrement : la donnée reste en base, et seule sa version masquée est affichée.

## Analogie

Un relevé où ne figurent que les quatre derniers chiffres d'un numéro de carte.

## En pratique

```text
-- SQL Server : l'e-mail est masqué pour les utilisateurs sans droit de lecture complet
ALTER TABLE client
ALTER COLUMN email ADD MASKED WITH (FUNCTION = 'email()');
```

## Pièges courants

- Croire que le masque protège contre quelqu'un qui a les droits de lecture complets.
- Croire qu'un masque en application suffit : une requête SQL directe peut lire la donnée complète.

## À retenir

- Le masquage cache, il ne chiffre pas.
- La base n'affiche que la version masquée aux utilisateurs concernés.
