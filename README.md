# Movie Search App using OMDb API

This is a simple and responsive web app that allows users to search for movies by title using the **OMDb (Open Movie Database) API**. It displays movie posters and basic information in a card layout. Clicking a card opens a popup modal with more detailed information.

---

** Overview **

This app uses the following OMDb API endpoints:

- **Search Endpoint**:  
  `https://www.omdbapi.com/?s=TITLE&apikey=YOUR_API_KEY`  
  Used to fetch a list of movies based on the search query.

- **Detail Endpoint**:  
  `https://www.omdbapi.com/?i=IMDB_ID&apikey=YOUR_API_KEY`  
  Used to fetch full details of a specific movie when a card is clicked.

We chose these endpoints because they cover both general search and detailed views with minimal data overhead.

------------------------------------------------------------------------------

** Setup **
### 1. Clone or Download the Project

```bash
git clone https://github.com/Nithyasri-Thirumal/movie-search-app.git
cd movie-search-app

2. Insert Your OMDb API Key
      
      Open the app.js file.

      Replace the placeholder with your actual OMDb API key:

      const API_KEY = "YOUR_API_KEY"; // ← replace with your OMDb API key
    
      If you don't have an API key, you can get one for free at
       http://www.omdbapi.com/apikey.aspx

3. Open index.html
    You can open the file directly in your browser:

    Double-click index.html, or

    Right-click > "Open With" > your browser of choice

    No need for a server or build tools!

    ##
    ----------------------------------------------------------------------

   ** Usage**
     
     1.Enter a movie title into the input field.

     2.Click the "Search" button.

     3.Movies will appear as cards with:

           >Poster

           >Title

           >Release Year

     4.Click any movie card to open a popup modal with:

           >Plot

           >Genre

           >Runtime

           >Actors

      5.Click "Close" to close the modal.


-------------------------------------------------------------------------------
**Challenges Faced**
 >Handling Missing Posters
    Some movies in the OMDb database have missing poster images. We handled this by using a fallback image when "Poster": "N/A" is returned.

 >Responsive Design
    I used CSS Grid to create a responsive layout that works well on both mobile and desktop.

 >Dynamic Modal Content
    Ensured only one modal exists and gets dynamically updated when a movie card is clicked, without creating multiple modals or nested popups.

-------------------------------------------------------------------------------
