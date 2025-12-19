# 🎬 BBool Movies - Piattaforma Recensioni Film

**BBool Movies** è una web application Full Stack che permette agli utenti di esplorare un catalogo di film e lasciare recensioni in tempo reale. Il progetto simula le funzionalità core di piattaforme come IMDb o Rotten Tomatoes.

## 🚀 Panoramica
Il progetto è stato sviluppato con l'obiettivo di gestire una relazione **One-to-Many** completa (un Film ha molte Recensioni) e di creare un'architettura che separi nettamente la logica di business (API Backend) dall'interfaccia utente (Frontend React).

### Funzionalità Principali
* **Catalogo:** Visualizzazione dei film con locandine e dettagli.
* **Dettaglio Film:** Pagina dedicata con info approfondite e lista recensioni dinamica.
* **Recensioni:** Sistema per aggiungere recensioni (Voto 1-5 e Testo) con aggiornamento immediato della pagina.
* **API REST:** Backend robusto che serve dati in formato JSON e gestisce gli errori (404, 500).

---

## 🛠 Tech Stack

### Backend (Server)
* **Node.js & Express:** Framework per la creazione delle API RESTful.
* **MySQL:** Database relazionale per la persistenza dei dati.
* **MySQL2:** Driver per la connessione al DB e prepared statements (sicurezza contro SQL Injection).
* **MVC Pattern:** Struttura organizzata in Router, Controller e Middleware.

### Frontend (Client)
* **React (Vite):** Libreria per l'interfaccia utente veloce e reattiva.
* **React Router:** Gestione della navigazione Single Page Application (SPA).
* **Context API:** Gestione dello stato globale per i dati dei film.
* **Axios:** Client HTTP per le chiamate al server.
* **CSS3:** Styling responsive con Flexbox e Grid.