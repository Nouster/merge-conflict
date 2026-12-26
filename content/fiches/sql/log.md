---
mot: LOG
titre: LOG
niveau: 1
voir_aussi: [WAL, ERROR, AUDIT]
docs:
  - titre: Documentation SQLite – Write-Ahead Logging
    url: https://www.sqlite.org/wal.html
defis:
  - affirmation: "Le journal d'erreurs et le journal de transactions (WAL) ont le même rôle."
    reponse: faux
    explication: "Le journal d'erreurs note les événements pour le diagnostic ; le WAL garantit la durabilité des écritures."
    phrase: "Confondre le journal d'erreurs avec le journal de transactions (WAL, redo log), qui sert à la durabilité des écritures."
  - affirmation: "Un journal que personne ne consulte peut laisser une panne passer inaperçue."
    reponse: vrai
    explication: "Les erreurs sont là, mais personne ne les voit : la panne n'est découverte que tard."
    phrase: "Il faut le consulter régulièrement."
---

## Définition

Le **log** (journal) est le fichier où le serveur note ce qui se passe : erreurs, connexions, requêtes lentes. Il sert à comprendre une panne après coup.

## Analogie

Le carnet de bord d'un bateau : on y écrit les incidents pour savoir ce qui s'est passé pendant la traversée.

## En pratique

```text
2026-03-14 09:30:12 ERROR  relation "client" does not exist
2026-03-14 09:31:02 WARN   requête lente : 2,4 s
```

## Pièges courants

- Confondre le journal d'erreurs avec le journal de transactions (WAL, redo log), qui sert à la durabilité des écritures.
- Ne jamais lire le journal : une erreur répétée passe inaperçue.

## À retenir

- Le journal note les événements.
- Il sert au diagnostic.
- Il faut le consulter régulièrement.
