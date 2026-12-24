# EventHub
Application Angular 22 de gestion et de réservation des événements des clubs étudiants.

## Création du projet
Projet généré avec Angular CLI 22 :
```bash
ng new eventhub --standalone --routing --style=css
```

## Lancement
```bash
npm install         # à faire une fois 
ng serve --open     # ouvre http://localhost:4200
ng build            # compile le projet
```

## Comptes de démonstration
| Identifiant | Mot de passe | Rôle |
| etudiant@iset.tn | etudiant123 | Étudiant |
| club@iset.tn | club123 | Organisateur |

## Exigences réalisées
| Code | Exigence | État |
| EF-01 | Structure générale | Réalisé |
| EF-02 | Liste des événements | Réalisé |
| EF-03 | Recherche, filtres et tri | Réalisé |
| EF-04 | Détail d'un événement | Réalisé |
| EF-05 | Connexion et guards | Réalisé |
| EF-06 | Réservation | Réalisé |
| EF-07 | Mes réservations | Réalisé |
| EF-08 | Création d'un événement | Réalisé |
| EF-09 | Page 404 | Réalisé |

## Bonus
EF-10|Interface responsive

## Difficultés rencontrées

## Captures d'écran
![Connexion](docs/connexion.png)
![Liste](docs/liste.png)
![Détail](docs/detail.png)
![Réservation](docs/reservation.png)
![RéservationConfirmée](docs/reservationConfirmee.png)
![MesRéservations](docs/mes-reservations.png)
![Création](docs/creation.png)
![CréationRéussite](docs/creationReussite.png)
![Introuvable](docs/introuvable.png)