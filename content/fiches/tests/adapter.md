---
mot: ADAPTER
titre: "Adapter (adaptateur)"
niveau: 2
voir_aussi: [MOCK, FAKE, STUB, MOCKITO]
docs:
  - titre: "Alistair Cockburn – Hexagonal architecture"
    url: https://alistair.cockburn.us/hexagonal-architecture/
defis:
  - affirmation: "Le rôle d'un adaptateur est de traduire, pas de prendre les décisions métier."
    reponse: vrai
    explication: "La logique reste dans le code métier."
    phrase: "L'adaptateur traduit, il ne décide pas."
  - affirmation: "Doubler l'interface suffit à vérifier que l'adaptateur fonctionne."
    reponse: faux
    explication: "La traduction vers la bibliothèque n'est alors jamais exécutée."
    phrase: "Croire que doubler l'interface suffit à vérifier l'adaptateur lui-même."
---

## Définition

Un **adapter** **traduit une interface en une autre** : il enveloppe une bibliothèque ou un service externe derrière un contrat qui vous appartient. Le code métier ne connaît que ce contrat, facile à doubler en test.

## Analogie

Un adaptateur de prise : l'appareil ne change pas, seule la forme du branchement est traduite.

## En Java

```java
interface Courrier {
    void envoyer(String texte);
}
class BibliothequeTierce {
    void sendMail(String body, int priority) {
    }
}

class CourrierAdapter implements Courrier {
    private final BibliothequeTierce lib = new BibliothequeTierce();

    public void envoyer(String texte) {
        lib.sendMail(texte, 1); // la traduction est ici, et seulement ici
    }
}
```

## Pièges courants

- Mettre de la logique métier dans l'adaptateur.
- Croire que doubler l'interface suffit à vérifier l'adaptateur lui-même.

## À retenir

- L'adaptateur traduit, il ne décide pas.
- On double l'interface, on teste l'adaptateur en intégration.
