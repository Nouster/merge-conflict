---
mot: CORE
titre: "core (cœur)"
niveau: 3
voir_aussi: [SERVE, DEPLOY]
docs:
  - titre: "Kubernetes – Resource management"
    url: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/
  - titre: "LangChain – Core reference"
    url: https://reference.langchain.com/python/langchain-core
defis:
  - affirmation: "Un cœur est une unité d'un processeur capable d'exécuter des instructions."
    reponse: vrai
    explication: "Plusieurs travaillent en parallèle."
    phrase: "`core` désigne **le centre : une unité de calcul du processeur, ou le noyau d'une bibliothèque** sur lequel le reste s'appuie (`langchain_core`, `CoreV1Api`)."
  - affirmation: "Dans un conteneur, `os.cpu_count()` donne à coup sûr les cœurs accordés."
    reponse: faux
    explication: "La limite peut être plus basse."
    phrase: "Se fier à `os.cpu_count()` dans un conteneur : vérifier la limite réellement accordée."
---

## Définition

`core` désigne **le centre : une unité de calcul du processeur, ou le noyau d'une bibliothèque** sur lequel le reste s'appuie (`langchain_core`, `CoreV1Api`).

## Analogie

Les cuisiniers d'un restaurant : plus il y en a, plus on avance, tant qu'ils ne se gênent pas.

## En pratique

```python
def acceleration(part_parallele, coeurs):
    # loi d'Amdahl
    return 1 / ((1 - part_parallele) + part_parallele / coeurs)

for n in (2, 8, 64):
    print(n, round(acceleration(0.9, n), 1))  # plafonne sous 10
```

## Pièges courants

- Se fier à `os.cpu_count()` dans un conteneur : vérifier la limite réellement accordée.
- Empiler deux niveaux de parallélisme : limiter les threads des bibliothèques de calcul.

## À retenir

- Unité de calcul ou noyau logiciel.
- Le parallélisme a un plafond.
