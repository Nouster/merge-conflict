---
mot: REVOKE
titre: REVOKE
niveau: 3
voir_aussi: [GRANT, AUDIT]
docs:
  - titre: Documentation PostgreSQL – REVOKE
    url: https://www.postgresql.org/docs/current/sql-revoke.html
defis:
  - affirmation: "`REVOKE` supprime le compte de l'utilisateur."
    reponse: faux
    explication: "Il retire seulement un droit ; le compte reste."
    phrase: "`REVOKE` retire un droit, pas le compte."
  - affirmation: "Un droit accordé à un rôle reste tant qu'on ne le retire pas."
    reponse: vrai
    explication: "D'où l'intérêt de revoir les droits."
    phrase: "Un droit accordé reste tant qu'on ne le retire pas."
---

## Définition

**`REVOKE`** **retire** un droit accordé par `GRANT`. Le compte existe toujours, il ne peut simplement plus faire cette action.

## Analogie

Désactiver un badge pour une salle, sans renvoyer la personne.

## En pratique

```bash
# PostgreSQL : l'application n'a plus le droit d'effacer des clients
psql -d boutique -c "REVOKE DELETE ON client FROM appli;"
```

## Pièges courants

- Oublier les droits hérités d'un rôle : le droit retiré revient par un autre chemin.
- Ne jamais revoir les droits après un départ ou un changement de poste.

## À retenir

- `REVOKE` retire un droit, pas le compte.
- Un droit accordé reste tant qu'on ne le retire pas.
