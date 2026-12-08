---
mot: PROXY
titre: Proxy
niveau: 2
voir_aussi: [DECORATEUR, FACADE, DELEGATION]
docs:
  - titre: Refactoring.Guru – Proxy
    url: https://refactoring.guru/fr/design-patterns/proxy
defis:
  - affirmation: "Un proxy Spring n'intercepte pas un appel `this.methode()` : `@Transactional` est alors ignoré."
    reponse: vrai
    explication: "L'appel ne passe pas par le proxy."
    phrase: "Oublier qu'un proxy Spring n'intercepte pas les appels internes (`this.methode()`) : `@Transactional` est alors ignoré."
  - affirmation: "Proxy et Décorateur ont la même intention."
    reponse: faux
    explication: "Le proxy contrôle l'accès, le décorateur ajoute des fonctionnalités."
    phrase: "Confondre avec le Décorateur : le proxy contrôle l'accès, le décorateur ajoute des fonctionnalités."
---

## Définition

Un **Proxy** est un intermédiaire qui a la **même interface** que l'objet réel et **contrôle l'accès** à celui-ci : chargement paresseux, cache, contrôle des droits, journalisation, appel à distance. Spring et Hibernate créent des proxys automatiquement pour les transactions et le chargement des données.

## Analogie

La secrétaire d'un directeur : on lui parle comme au directeur, mais elle filtre les appels, prend les messages et ne dérange le directeur que si nécessaire.

## En Java

```java
interface Image {
    String afficher();
}

class ImageHD implements Image {
    private final String fichier;

    ImageHD(String fichier) {
        this.fichier = fichier;
        System.out.println("Chargement coûteux de " + fichier);
    }

    public String afficher() { return "affichage de " + fichier; }
}

// Proxy virtuel : l'image n'est chargée qu'au premier affichage
class ImageParesseuse implements Image {
    private final String fichier;
    private ImageHD reelle;

    ImageParesseuse(String fichier) { this.fichier = fichier; }

    public String afficher() {
        if (reelle == null) reelle = new ImageHD(fichier);
        return reelle.afficher();
    }
}
```

## Pièges courants

- Oublier qu'un proxy Spring n'intercepte pas les appels internes (`this.methode()`) : `@Transactional` est alors ignoré.
- Rendre le proxy visible en comparant les classes (`getClass()`).
- Confondre avec le Décorateur : le proxy contrôle l'accès, le décorateur ajoute des fonctionnalités.

## À retenir

- Même interface que l'objet réel.
- Contrôle l'accès : paresse, cache, droits, distance.
- Très utilisé par les frameworks Java.
