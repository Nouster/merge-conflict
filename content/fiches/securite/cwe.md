---
mot: CWE
titre: "CWE"
niveau: 3
voir_aussi: [CVE, CVSS, SAST, OWASP]
docs:
  - titre: "MITRE – Common Weakness Enumeration"
    url: https://cwe.mitre.org/
defis:
  - affirmation: "Une CWE désigne une faille précise d'un produit donné."
    reponse: faux
    explication: "C'est la CVE qui désigne une faille précise."
    phrase: "Une CWE décrit une famille de faiblesses."
  - affirmation: "CWE-89 correspond à l'injection SQL."
    reponse: vrai
    explication: "C'est la catégorie de cette faiblesse."
    phrase: "CWE-89 désigne l'injection SQL."
---

## Définition

**CWE** (*Common Weakness Enumeration*) est le **catalogue des types de faiblesses** logicielles, tenu par MITRE. Une **CVE** est un cas concret dans un produit ; la **CWE** dit à quelle famille d'erreurs il appartient.

## Analogie

Le nom d'une maladie (CWE) face au dossier d'un patient précis (CVE).

## En pratique

```json
{
  "id": "CVE-2021-44228",
  "produit": "log4j-core",
  "faiblesses": ["CWE-502", "CWE-20", "CWE-917"]
}
```

## Pièges courants

- Confondre CWE (famille) et CVE (cas précis).
- Corriger un cas sans chercher les autres de la même famille.

## À retenir

- Une CWE décrit une famille de faiblesses.
- CWE-89 désigne l'injection SQL.
- CWE = type de faiblesse.
