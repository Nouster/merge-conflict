---
mot: TYPO
titre: "Faute de frappe"
niveau: 3
voir_aussi: [REGEX, CLEAN, DEDUP]
docs:
  - titre: "Meilisearch – Typo tolerance"
    url: https://www.meilisearch.com/docs/capabilities/full_text_search/relevancy/typo_tolerance_settings
  - titre: "PyPA – Name normalization"
    url: https://packaging.python.org/en/latest/specifications/name-normalization/
defis:
  - affirmation: "Une distance d'édition permet de retrouver un mot mal orthographié."
    reponse: vrai
    explication: "Elle compte les modifications nécessaires."
    phrase: "Une petite distance d'édition signale une faute de frappe probable."
  - affirmation: "Un paquet au nom presque identique est forcément le bon."
    reponse: faux
    explication: "Il peut s'agir de typosquattage."
    phrase: "Installer un nom approchant sans vérifier : le paquet peut être malveillant, épinglez nom, version et empreinte."
---

## Définition

Une **faute de frappe** (typo) est **une erreur de saisie qui déforme un mot**. Une petite distance d'édition signale une faute de frappe probable.

## Analogie

Une adresse avec un chiffre inversé : le facteur devine, la machine non, sauf si on lui apprend.

## En pratique

```python
from difflib import get_close_matches

connus = ["numpy", "pandas", "requests"]
saisie = "reqeusts"
print(get_close_matches(saisie, connus, n=1))  # suggestion
```

## Pièges courants

- Installer un nom approchant sans vérifier : le paquet peut être malveillant, épinglez nom, version et empreinte.
- Corriger automatiquement les identifiants : deux codes proches peuvent être différents, proposez sans remplacer.

## À retenir

- Distance d'édition pour suggérer.
- Vérifier les noms de paquets.
