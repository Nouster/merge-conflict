---
mot: REFUS
titre: Refus par défaut
niveau: 2
voir_aussi: [ALLOWLIST, MOINDRE, PERMISSION]
docs:
  - titre: OWASP – Authorization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Une adresse sans règle de sécurité doit être ouverte à tous."
    reponse: faux
    explication: "Elle doit être fermée."
    phrase: "Tout ce qui n'est pas permis est interdit."
  - affirmation: "Avec le refus par défaut, un oubli bloque au lieu d'exposer."
    reponse: vrai
    explication: "L'erreur est sans danger."
    phrase: "Un oubli bloque au lieu d'exposer."
---

## Définition

Le **refus par défaut** (deny by default) interdit tout ce qui n'est pas **explicitement permis**. Si un développeur oublie une règle pour une nouvelle adresse, elle reste **fermée** : l'oubli crée un bug visible, pas une faille.

## Analogie

Une boîte de nuit où l'on n'entre que si son nom est sur la liste.

## En pratique

```yaml
# Règles d'une passerelle d'API : tout est refusé sauf ce qui est listé
regles:
  - chemin: /api/produits
    methodes: [GET]
    acces: public
  - chemin: /api/commandes
    methodes: [GET, POST]
    acces: authentifie
defaut: refuser
```

## Pièges courants

- Finir la configuration par « tout le reste est autorisé ».
- Ouvrir une adresse « temporairement » sans règle.

## À retenir

- Tout ce qui n'est pas permis est interdit.
- Un oubli bloque au lieu d'exposer.
