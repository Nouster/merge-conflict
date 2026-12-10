---
mot: ACCES
titre: Contrôle d'accès
niveau: 2
voir_aussi: [PROXY, INVISIBLE, FACADE]
docs:
  - titre: Refactoring.Guru – Proxy
    url: https://refactoring.guru/fr/design-patterns/proxy
defis:
  - affirmation: "Un proxy de protection oblige à changer l'objet réel pour vérifier les droits."
    reponse: faux
    explication: "Il vérifie avant de relayer ; l'objet réel ne change pas."
    phrase: "Un proxy de protection vérifie les droits puis relaie."
  - affirmation: "Une couche d'accès aux données regroupe tout ce qui parle à la base."
    reponse: vrai
    explication: "Le reste du code ne voit pas le SQL."
    phrase: "Une couche d'accès aux données regroupe le code qui parle à la base."
---

## Définition

L'**accès** à un objet ou à une ressource peut être **contrôlé** ou **regroupé**. Un **proxy de protection** vérifie les droits avant de relayer l'appel. Une **couche d'accès aux données** rassemble au même endroit tout le code qui parle à la base.

## Analogie

Le vigile à l'entrée : il vérifie le badge, puis te laisse entrer dans le même bâtiment.

## En Java

```java
interface Dossier { String lire(); }

class DossierMedical implements Dossier {
    public String lire() { return "contenu confidentiel"; }
}

class DossierProtege implements Dossier {   // proxy de protection
    private final Dossier reel = new DossierMedical();
    private final String role;
    DossierProtege(String role) { this.role = role; }
    public String lire() {
        if (!role.equals("medecin")) throw new SecurityException("accès refusé");
        return reel.lire();
    }
}
```

## Pièges courants

- Mélanger la vérification des droits avec le code métier de l'objet.
- Laisser une autre porte d'entrée vers l'objet réel, qui contourne le contrôle.

## À retenir

- Un proxy de protection vérifie les droits puis relaie.
- Une couche d'accès aux données regroupe le code qui parle à la base.
