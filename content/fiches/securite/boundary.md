---
mot: BOUNDARY
titre: "Trust boundary (frontière de confiance)"
niveau: 3
voir_aussi: [DFD, STRIDE, VALIDATE, SURFACE]
docs:
  - titre: "OWASP – Threat Modeling"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
defis:
  - affirmation: "Les données du navigateur sont fiables si l'interface les a déjà validées."
    reponse: faux
    explication: "Elles traversent une frontière : on revalide côté serveur."
    phrase: "On revalide à chaque frontière de confiance."
  - affirmation: "Une frontière de confiance sépare des zones de niveaux de confiance différents."
    reponse: vrai
    explication: "Les données qui la franchissent doivent être contrôlées."
    phrase: "On contrôle ce qui franchit la frontière."
---

## Définition

Une **trust boundary** est la **limite entre deux zones qui ne se font pas la même confiance** : navigateur et serveur, Internet et réseau interne. Toute donnée qui la franchit doit être **vérifiée**.

## Analogie

Le contrôle à la frontière : on inspecte les bagages à l'entrée, quoi qu'en dise le voyageur.

## En Java

```java
class Commande {
    static int quantite(String saisie) {
        int q = Integer.parseInt(saisie);     // la saisie franchit la frontière
        if (q < 1 || q > 100) throw new IllegalArgumentException("quantité");
        return q;
    }
}
```

## Pièges courants

- Valider uniquement dans le navigateur.
- Considérer tout service interne comme fiable.

## À retenir

- On revalide à chaque frontière de confiance.
- On contrôle ce qui franchit la frontière.
- Frontière = changement de niveau de confiance.
