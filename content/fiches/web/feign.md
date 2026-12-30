---
mot: "FEIGN"
titre: "Client Feign"
niveau: 2
voir_aussi: [EXAMPLE, ASSERT]
docs:
  - titre: Documentation officielle
    url: https://github.com/OpenFeign/feign
defis:
  - reponse: vrai
    affirmation: "OpenFeign est la version reprise par Spring Cloud."
    explication: "Feign génère un client qui envoie de vraies requêtes HTTP."
    phrase: "OpenFeign est la version reprise par Spring Cloud."
  - reponse: faux
    affirmation: "Feign est un simulateur de réponses qui remplace le service réel."
    explication: "Feign appelle le vrai service, il ne le remplace pas."
    phrase: "Ne pas confondre Feign et un simple mock : Feign fait de vrais appels réseau, un mock remplace le service."
---

## Définition

**Feign** est une bibliothèque Java qui décrit un client HTTP sous forme d'interface annotée : chaque méthode devient un appel réseau. Née chez Netflix, elle est devenue le projet communautaire OpenFeign, que Spring Cloud intègre.

## Analogie

C'est un standard téléphonique qui passe l'appel à ta place : tu appelles une méthode, la requête part toute seule.

## En pratique

```text
interface ArticleClient {
    @RequestLine("GET /articles/{id}")
    String get(@Param("id") long id);
}
```

## Pièges courants

- Ne pas confondre Feign et un simple mock : Feign fait de vrais appels réseau, un mock remplace le service.
- Les annotations décrivent la requête, elles ne l'exécutent pas seules.

## À retenir

- Feign transforme une interface Java annotée en client HTTP.
- OpenFeign est la version reprise par Spring Cloud.
