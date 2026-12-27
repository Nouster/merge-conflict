---
mot: CVSS
titre: "CVSS"
niveau: 3
voir_aussi: [CVE, CWE, RISK, IMPACT]
docs:
  - titre: "FIRST – CVSS"
    url: https://www.first.org/cvss/
defis:
  - affirmation: "Un score CVSS de 9,8 prouve que votre application est attaquée."
    reponse: faux
    explication: "Il mesure la gravité, pas l'attaque réelle."
    phrase: "CVSS note la gravité d'une faille."
  - affirmation: "Le score CVSS va de 0 à 10."
    reponse: vrai
    explication: "10 est le plus grave."
    phrase: "CVSS note de 0 à 10."
---

## Définition

**CVSS** (*Common Vulnerability Scoring System*) note la **gravité d'une faille de 0 à 10** à partir de critères : accès requis, complexité, impact. Le **contexte** reste à évaluer.

## Analogie

L'échelle des séismes : elle mesure la force, pas les dégâts dans votre maison.

## En pratique

```json
{
  "cve": "CVE-2021-44228",
  "baseScore": 10.0,
  "vector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H"
}
```

## Pièges courants

- Trier uniquement sur le score, sans regarder si la faille est exploitée.
- Confondre gravité et risque.

## À retenir

- CVSS note la gravité d'une faille.
- CVSS note de 0 à 10.
- Note de 0 à 10.
