---
mot: CONTINUE
titre: CONTINUE (PL/pgSQL)
niveau: 3
voir_aussi: [TRIGGER, PROCEDURE]
docs:
  - titre: Documentation PostgreSQL – Structures de contrôle PL/pgSQL
    url: https://www.postgresql.org/docs/current/plpgsql-control-structures.html
defis:
  - affirmation: "`CONTINUE` met fin à la boucle PL/pgSQL."
    reponse: faux
    explication: "Il passe seulement à l'itération suivante ; c'est `EXIT` qui quitte la boucle."
    phrase: "Croire que `CONTINUE` arrête la boucle : c'est `EXIT` qui la quitte."
  - affirmation: "`CONTINUE WHEN` saute l'itération en cours si la condition est vraie."
    reponse: vrai
    explication: "La suite du corps de la boucle n'est pas exécutée pour ce tour."
    phrase: "`CONTINUE WHEN condition` : saut conditionnel."
---

## Définition

**`CONTINUE`** passe directement à l'itération suivante d'une boucle PL/pgSQL, sans exécuter la fin du corps. `CONTINUE WHEN condition` ne saute que si la condition est vraie. La boucle n'est pas quittée : c'est `EXIT` qui le fait.

## Analogie

Un contrôleur qui laisse passer le voyageur suivant quand un billet est invalide. Il reste à son poste : il ne ferme pas le contrôle.

## En pratique

```text
DO $$
DECLARE i int;
BEGIN
  FOR i IN 1..5 LOOP
    CONTINUE WHEN i % 2 = 0;  -- saute les nombres pairs
    RAISE NOTICE '%', i;      -- affiche 1, 3, 5
  END LOOP;
END $$;
```

## Pièges courants

- Croire que `CONTINUE` arrête la boucle : c'est `EXIT` qui la quitte.
- Confondre `CONTINUE` avec `RETURN`, qui quitte la fonction entière.
- Placer le `CONTINUE` après le traitement qu'on voulait sauter.

## À retenir

- `CONTINUE` : itération suivante.
- `CONTINUE WHEN condition` : saut conditionnel.
- `EXIT` quitte la boucle.
