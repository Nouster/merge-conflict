---
mot: AUDIT
titre: Journal d'audit
niveau: 3
voir_aussi: [TRIGGER, GRANT, REVOKE]
docs:
  - titre: Documentation SQLite – CREATE TRIGGER
    url: https://www.sqlite.org/lang_createtrigger.html
defis:
  - affirmation: "Ceux qu'un journal d'audit surveille doivent pouvoir le modifier."
    reponse: faux
    explication: "Ils ne doivent pas pouvoir y toucher."
    phrase: "Ceux qu'il surveille ne doivent pas pouvoir le modifier."
  - affirmation: "Un trigger peut remplir un journal d'audit sans changer l'application."
    reponse: vrai
    explication: "À chaque `UPDATE` ou `DELETE`."
    phrase: "Un trigger peut remplir un journal d'audit sans changer l'application."
---

## Définition

Un **journal d'audit** garde la trace de **qui** a fait **quoi** et **quand** sur les données sensibles. Il sert à enquêter après un incident et à prouver ce qui s'est passé.

## Analogie

Le registre des visiteurs à l'accueil : nom, heure d'arrivée, personne visitée.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, email TEXT);
CREATE TABLE audit (quand TEXT DEFAULT CURRENT_TIMESTAMP, action TEXT, client_id INTEGER);
CREATE TRIGGER audit_suppression AFTER DELETE ON client
BEGIN
  INSERT INTO audit (action, client_id) VALUES ('suppression', OLD.id);
END;
INSERT INTO client (email) VALUES ('ada@ex.fr');
DELETE FROM client WHERE id = 1;
SELECT action, client_id FROM audit;   -- suppression | 1
```

## Pièges courants

- Laisser l'application écrire et effacer dans sa propre table d'audit.
- Y ranger des données sensibles en clair, comme des mots de passe.

## À retenir

- Un trigger peut remplir un journal d'audit sans changer l'application.
- Ceux qu'il surveille ne doivent pas pouvoir le modifier.
