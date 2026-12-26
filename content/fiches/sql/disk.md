---
mot: DISK
titre: DISK
niveau: 1
voir_aussi: [JOURNAL, SAUVEGARDE, DUMP]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Une base SQLite ouverte en mémoire (:memory:) est conservée sur le disque."
    reponse: faux
    explication: "Une base en mémoire disparaît à la fermeture."
    phrase: "Une base en mémoire (:memory:) disparaît à la fermeture."
  - affirmation: "Une base SQLite stockée dans un fichier .db survit à l'arrêt du programme."
    reponse: vrai
    explication: "Les données écrites sur le disque restent après extinction."
    phrase: "Un fichier .db survit à l'arrêt du programme."
---

## Définition

Le **disque** est le support où les données restent après l'extinction de la machine, par opposition à la mémoire vive, effacée à chaque arrêt. Une base sauvegardée dans un fichier est sur disque.

## Analogie

Un cahier où l'on écrit à la main : il garde les notes même quand on éteint la lumière, contrairement à un tableau effacé en fin de cours.

## En pratique

```text
Base sur disque : boutique.db        (persistante)
Base en mémoire : :memory:           (perdue à la fermeture)
```

## Pièges courants

- Croire qu'une base de test en mémoire garde ses données : elle repart de zéro.
- Oublier que le disque peut tomber en panne : il faut des sauvegardes.

## À retenir

- Une base en mémoire (:memory:) disparaît à la fermeture.
- Un fichier .db survit à l'arrêt du programme.
- Le disque conserve les données après extinction.
