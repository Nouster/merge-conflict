---
mot: WSDL
titre: "WSDL"
niveau: 2
voir_aussi: [SOAP, CONTRACT]
docs:
  - titre: "W3C – WSDL 2.0"
    url: https://www.w3.org/TR/wsdl20/
defis:
  - affirmation: "Le WSDL décrit le service sans échanger de message."
    reponse: vrai
    explication: "C'est un document de description ; les messages circulent dans SOAP."
    phrase: "Confondre WSDL et SOAP : le WSDL décrit le service, il n'échange aucun message."
  - affirmation: "Le WSDL est le protocole qui transporte les messages SOAP."
    reponse: faux
    explication: "Le WSDL décrit le service ; c'est SOAP qui transporte les messages."
    phrase: "Croire que le WSDL transporte les messages : il ne fait que décrire le service."
---

## Définition

Le **WSDL** (Web Services Description Language) est un document XML qui décrit les opérations, messages et adresses d'un service SOAP. Des outils le lisent pour générer automatiquement le code client.

## Analogie

Le catalogue d'un fournisseur : il liste ce qu'on peut commander, sans livrer la commande.

## En pratique

```text
<wsdl:operation name="GetSolde">
  <wsdl:input message="tns:GetSoldeRequest"/>
</wsdl:operation>
```

## Pièges courants

- Confondre WSDL et SOAP : le WSDL décrit le service, il n'échange aucun message.
- Croire que le WSDL transporte les messages : il ne fait que décrire le service.

## À retenir

- Le WSDL décrit un service SOAP.
- Des outils génèrent le client à partir de lui.
