---
mot: BUFFER
titre: Tampon (buffer)
niveau: 3
voir_aussi: [CACHE, DISK]
docs:
  - titre: Documentation PostgreSQL – Ressources mémoire
    url: https://www.postgresql.org/docs/current/runtime-config-resource.html
defis:
  - affirmation: "Une donnée présente dans le buffer est forcément déjà écrite sur le disque."
    reponse: faux
    explication: "Une page modifiée peut rester en mémoire et n'être écrite sur disque qu'au checkpoint."
    phrase: "Croire qu'une donnée en buffer est écrite sur disque : elle peut être modifiée en mémoire et écrite plus tard."
  - affirmation: "Le buffer garde en mémoire les pages de données déjà lues, pour éviter de les relire du disque."
    reponse: vrai
    explication: "Une lecture en mémoire est bien plus rapide qu'une lecture disque."
    phrase: "garde en RAM les pages lues"
---

## Définition

Le **buffer** (tampon) est une zone de mémoire où le moteur garde les **pages de données** lues depuis le disque. Une page déjà en mémoire n'a pas besoin d'être relue sur le disque.

## Analogie

Un plan de travail : les outils utilisés souvent restent à portée de main, pas au garage. Le plan est petit, il faut donc choisir ce qu'on y pose.

## En pratique

```text
# postgresql.conf
shared_buffers = 2GB   # taille du cache partagé de PostgreSQL
```

## Pièges courants

- Croire qu'une donnée en buffer est écrite sur disque : elle peut être modifiée en mémoire et écrite plus tard.
- Mettre shared_buffers très haut : PostgreSQL s'appuie aussi sur le cache du système d'exploitation.

## À retenir

- Le buffer garde en RAM les pages lues.
- Plus de pages en mémoire, moins de lectures disque.
- Le réglage se fait dans la configuration du serveur.
