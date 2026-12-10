---
mot: VIRTUEL
titre: Proxy virtuel
niveau: 2
voir_aussi: [PROXY, LAZY, INVISIBLE]
docs:
  - titre: Refactoring.Guru – Proxy
    url: https://refactoring.guru/fr/design-patterns/proxy
defis:
  - affirmation: "Un proxy virtuel crée l'objet réel dès sa propre construction."
    reponse: faux
    explication: "Il attend le premier vrai besoin."
    phrase: "Le proxy virtuel crée l'objet coûteux au premier vrai besoin."
  - affirmation: "Si l'objet n'est jamais utilisé, le proxy virtuel ne le crée jamais."
    reponse: vrai
    explication: "C'est toute l'économie."
    phrase: "Si l'objet ne sert jamais, il n'est jamais créé."
---

## Définition

Un proxy **virtuel** se fait passer pour un objet **coûteux** (une grosse image, une connexion) sans le créer. Il ne le crée qu'au **premier vrai appel** : c'est le chargement paresseux, *lazy*.

## Analogie

Un menu de restaurant avec photos : le plat n'est cuisiné que si quelqu'un le commande.

## En Java

```java
interface Image { void afficher(); }

class ImageHD implements Image {
    ImageHD() { System.out.println("chargement long…"); }
    public void afficher() { System.out.println("image"); }
}

class ImageVirtuelle implements Image {
    private ImageHD reelle;
    public void afficher() {
        if (reelle == null) reelle = new ImageHD();   // créée au premier besoin seulement
        reelle.afficher();
    }
}
```

## Pièges courants

- Créer l'objet réel dans le constructeur du proxy : on perd tout le gain.
- Oublier que deux fils d'exécution peuvent créer l'objet en même temps.

## À retenir

- Le proxy virtuel crée l'objet coûteux au premier vrai besoin.
- Si l'objet ne sert jamais, il n'est jamais créé.
