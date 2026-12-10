---
mot: INDENTATION
titre: Indentation YAML
niveau: 1
voir_aussi: [YAML, WORKFLOW, ETAPE]
docs:
  - titre: YAML – Spécification 1.2 (indentation)
    url: https://yaml.org/spec/1.2.2/#61-indentation-spaces
defis:
  - affirmation: "En YAML, on peut indenter avec des tabulations."
    reponse: faux
    explication: "Seuls les espaces sont permis."
    phrase: "En YAML, seuls les espaces comptent : pas de tabulation."
  - affirmation: "Deux espaces de décalage rangent une clé sous la précédente."
    reponse: vrai
    explication: "C'est ce qui crée la structure."
    phrase: "Deux espaces de décalage rangent une clé sous la précédente."
---

## Définition

En YAML, l'**indentation** (les espaces en début de ligne) donne la **structure** : une clé décalée appartient à la clé du dessus. Un espace de trop ou de moins change le sens, ou casse le fichier.

## Analogie

Les retraits d'un plan de cours : un sous-titre décalé appartient au titre au-dessus.

## En pratique

```yaml
jobs:
  test:                 # 2 espaces : dans jobs
    runs-on: ubuntu-latest   # 4 espaces : dans test
    steps:
      - run: echo ok
```

## Pièges courants

- Mélanger deux et quatre espaces dans le même fichier.
- Copier un exemple depuis une page web qui a remplacé les espaces.

## À retenir

- En YAML, seuls les espaces comptent : pas de tabulation.
- Deux espaces de décalage rangent une clé sous la précédente.
