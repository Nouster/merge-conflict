---
mot: VULNERABILITE
titre: Vulnérabilité
niveau: 2
voir_aussi: [CVE, XSS, CSRF, IDOR]
docs:
  - titre: OWASP Top 10
    url: https://owasp.org/Top10/fr/
  - titre: FIRST – CVSS
    url: https://www.first.org/cvss/
defis:
  - affirmation: "Une vulnérabilité de score CVSS faible peut toujours attendre."
    reponse: faux
    explication: "Combinée à une autre, ou exposée sur Internet, elle peut devenir grave."
    phrase: "Laisser traîner une vulnérabilité « mineure » : combinée à une autre, elle peut devenir grave."
  - affirmation: "Le score CVSS note la gravité d'une vulnérabilité de 0 à 10."
    reponse: vrai
    explication: "À partir de 9, elle est critique."
    phrase: "Le score CVSS note sa gravité de 0 à 10."
---

## Définition

Une **vulnérabilité** est une **faiblesse** d'un système qu'une menace peut **exploiter**. On la décrit par sa famille (injection, contrôle d'accès…), son identifiant (CVE) et sa gravité, notée de 0 à 10 par le **score CVSS**.

## Analogie

Une porte de secours dont la serrure est cassée : tant que personne ne la teste, rien ne se passe ; le risque existe quand même.

## En pratique

```json
{
  "vulnerabilite": "Injection SQL dans /recherche",
  "famille": "A03 Injection",
  "cvss": 9.8,
  "gravite": "critique",
  "correctif": "requêtes paramétrées"
}
```

## Pièges courants

- Laisser traîner une vulnérabilité « mineure » : combinée à une autre, elle peut devenir grave.
- Ne regarder que son propre code : la plupart viennent des dépendances.

## À retenir

- Une faiblesse exploitable.
- Le score CVSS note sa gravité de 0 à 10.
