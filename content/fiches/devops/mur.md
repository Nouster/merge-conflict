---
mot: MUR
titre: Mur de la confusion
niveau: 1
voir_aussi: [SILO, OPS, DEVOPS]
docs:
  - titre: Atlassian – DevOps
    url: https://www.atlassian.com/devops
defis:
  - affirmation: "Le mur de la confusion sépare deux équipes de développeurs."
    reponse: faux
    explication: "Il sépare devs et exploitation."
    phrase: "Il sépare ceux qui changent le code de ceux qui le font tourner."
  - affirmation: "Derrière le mur, chacun accuse l'autre quand ça casse."
    reponse: vrai
    explication: "Personne n'est responsable de bout en bout."
    phrase: "Derrière le mur, chacun accuse l'autre quand ça casse."
---

## Définition

Le **mur de la confusion** est l'image d'un mur entre **développeurs** (qui veulent changer vite) et **exploitation** (qui veut de la stabilité). Le code est « jeté par-dessus », sans contexte.

## Analogie

Un colis lancé par-dessus la haie du voisin, sans un mot.

## En pratique

```bash
# de l'autre côté du mur, on reçoit juste un fichier et une consigne
scp app.jar ops@serveur:/tmp/ && echo "Tu peux l'installer ?"
```

## Pièges courants

- Livrer sans expliquer comment lancer et surveiller l'appli.
- Ne jamais voir comment son code se comporte en prod.

## À retenir

- Il sépare ceux qui changent le code de ceux qui le font tourner.
- Derrière le mur, chacun accuse l'autre quand ça casse.
