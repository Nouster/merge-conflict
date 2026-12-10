---
mot: ANALYZE
titre: ANALYZE
niveau: 3
voir_aussi: [EXPLAIN, SELECTIVITE, INDEX]
docs:
  - titre: Documentation SQLite – ANALYZE
    url: https://www.sqlite.org/lang_analyze.html
defis:
  - affirmation: "`ANALYZE` corrige les requêtes lentes en créant les index manquants."
    reponse: faux
    explication: "Il ne crée rien : il collecte des statistiques."
    phrase: "`ANALYZE` collecte des statistiques pour le planificateur."
  - affirmation: "Après un gros import, il est utile de relancer `ANALYZE`."
    reponse: vrai
    explication: "Les statistiques d'avant ne collent plus."
    phrase: "Après un gros import, il est utile de relancer `ANALYZE`."
---

## Définition

**`ANALYZE`** collecte des **statistiques** sur les tables et les index (nombre de lignes, répartition des valeurs). Le planificateur s'en sert pour choisir le meilleur plan.

## Analogie

Un GPS qui a reçu les infos trafic : il choisit mieux son itinéraire.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, ville TEXT);
CREATE INDEX idx_ville ON client(ville);
INSERT INTO client (ville) VALUES ('Lyon'), ('Lyon'), ('Paris');
ANALYZE;
SELECT * FROM sqlite_stat1;   -- les statistiques collectées
```

## Pièges courants

- Ne jamais le lancer : le planificateur devine et choisit parfois mal.
- Croire qu'il crée des index.

## À retenir

- `ANALYZE` collecte des statistiques pour le planificateur.
- Après un gros import, il est utile de relancer `ANALYZE`.
