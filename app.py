from flask import Flask, render_template, request, jsonify, session
import json
import uuid
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'movie_review_secret_key_2024'

# Data film lengkap dengan gambar yang valid
movies_data = {
    "top_rated": [
        {
            "id": 1, 
            "title": "John Wick 4", 
            "year": 2023, 
            "price": "$3.99", 
            "duration": "169 min",
            "rating": "8.5/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/gh2bmprLtUQ8oXCSluzfqaicyrm.jpg",
            "description": "John Wick uncovers a path to defeating The High Table.",
            "genre": ["Action", "Thriller", "Crime"],
            "type": "movie"
        },
        {
            "id": 2, 
            "title": "The Batman", 
            "year": 2022, 
            "price": "$3.99", 
            "duration": "176 min",
            "rating": "8.2/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/74xTEgt7R36Fpooo50r9T25onhq.jpg",
            "description": "Batman ventures into Gotham City's underworld.",
            "genre": ["Action", "Crime", "Drama", "Mystery"],
            "type": "movie"
        },
        {
            "id": 3, 
            "title": "Spider-Man: No Way Home", 
            "year": 2021, 
            "price": "$3.99", 
            "duration": "148 min",
            "rating": "8.3/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
            "description": "Spider-Man's identity is revealed to the world.",
            "genre": ["Action", "Adventure", "Fantasy", "Sci-Fi"],
            "type": "movie"
        },
        {
            "id": 4, 
            "title": "Dune", 
            "year": 2021, 
            "price": "$2.99", 
            "duration": "155 min",
            "rating": "8.0/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
            "description": "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset.",
            "genre": ["Adventure", "Drama", "Sci-Fi", "Epic"],
            "type": "movie"
        },
        {
            "id": 5,
            "title": "Inception",
            "year": 2010,
            "price": "$2.99",
            "duration": "148 min",
            "rating": "8.8/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
            "description": "A thief who steals corporate secrets through dream-sharing technology.",
            "genre": ["Action", "Sci-Fi", "Thriller"],
            "type": "movie"
        },
        {
            "id": 6,
            "title": "The Dark Knight",
            "year": 2008,
            "price": "$2.99",
            "duration": "152 min",
            "rating": "9.0/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
            "description": "Batman faces the Joker, a criminal mastermind who seeks to undermine order in Gotham.",
            "genre": ["Action", "Crime", "Drama", "Thriller"],
            "type": "movie"
        },
        {
            "id": 7,
            "title": "Interstellar",
            "year": 2014,
            "price": "$3.49",
            "duration": "169 min",
            "rating": "8.6/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
            "description": "A team of explorers travel through a wormhole in space to ensure humanity's survival.",
            "genre": ["Adventure", "Drama", "Sci-Fi"],
            "type": "movie"
        },
        {
            "id": 8,
            "title": "Avengers: Endgame",
            "year": 2019,
            "price": "$4.99",
            "duration": "181 min",
            "rating": "8.4/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
            "description": "The Avengers must undo Thanos's actions to restore order to the universe.",
            "genre": ["Action", "Adventure", "Drama", "Sci-Fi"],
            "type": "movie"
        },
        {
            "id": 9,
            "title": "The Shawshank Redemption",
            "year": 1994,
            "price": "$2.49",
            "duration": "142 min",
            "rating": "9.3/10",
            "quality": "HD",
            "image": "https://image.tmdb.org/t/p/w300/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
            "description": "Two imprisoned men bond over a number of years, finding solace and eventual redemption.",
            "genre": ["Drama"],
            "type": "movie"
        },
        {
            "id": 10,
            "title": "Pulp Fiction",
            "year": 1994,
            "price": "$2.99",
            "duration": "154 min",
            "rating": "8.9/10",
            "quality": "HD",
            "image": "https://image.tmdb.org/t/p/w300/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
            "description": "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine.",
            "genre": ["Crime", "Drama"],
            "type": "movie"
        }
    ],
    "latest_movies": [
        {
            "id": 11, 
            "title": "Avatar: The Way of Water", 
            "year": 2022, 
            "price": "$4.99", 
            "duration": "192 min",
            "rating": "7.8/10",
            "quality": "4K HDR",
            "image": "https://image.tmdb.org/t/p/w300/94xxm5701CzOdJdUEdIuwqZaowx.jpg",
            "description": "Jake Sully lives with his newfound family on Pandora.",
            "genre": ["Action", "Adventure", "Fantasy", "Sci-Fi"],
            "type": "movie"
        },
        {
            "id": 12, 
            "title": "Top Gun: Maverick", 
            "year": 2022, 
            "price": "$3.99", 
            "duration": "131 min",
            "rating": "8.3/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
            "description": "After thirty years, Maverick is still pushing the envelope.",
            "genre": ["Action", "Drama"],
            "type": "movie"
        },
        {
            "id": 13, 
            "title": "Black Panther: Wakanda Forever", 
            "year": 2022, 
            "price": "$3.99", 
            "duration": "161 min",
            "rating": "7.2/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
            "description": "The nation of Wakanda is pitted against intervening world powers.",
            "genre": ["Action", "Adventure", "Drama"],
            "type": "movie"
        },
        {
            "id": 14, 
            "title": "Everything Everywhere All at Once", 
            "year": 2022, 
            "price": "$2.99", 
            "duration": "139 min",
            "rating": "8.3/10",
            "quality": "HD",
            "image": "https://image.tmdb.org/t/p/w300/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
            "description": "An aging Chinese immigrant is swept up in an insane adventure.",
            "genre": ["Action", "Adventure", "Comedy", "Fantasy"],
            "type": "movie"
        },
        {
            "id": 15, 
            "title": "The Super Mario Bros. Movie", 
            "year": 2023, 
            "price": "$3.99", 
            "duration": "92 min",
            "rating": "7.1/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
            "description": "Mario and Luigi embark on an adventure through the Mushroom Kingdom.",
            "genre": ["Animation", "Adventure", "Comedy", "Family"],
            "type": "movie"
        },
        {
            "id": 16,
            "title": "Joker",
            "year": 2019,
            "price": "$3.99",
            "duration": "122 min",
            "rating": "8.4/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
            "description": "A mentally troubled comedian embarks on a downward spiral in Gotham City.",
            "genre": ["Crime", "Drama", "Thriller"],
            "type": "movie"
        },
        {
            "id": 17,
            "title": "Barbie",
            "year": 2023,
            "price": "$4.49",
            "duration": "114 min",
            "rating": "7.2/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
            "description": "Barbie and Ken are having the time of their lives in the colorful and perfect world of Barbie Land.",
            "genre": ["Adventure", "Comedy", "Fantasy"],
            "type": "movie"
        },
        {
            "id": 18,
            "title": "Mission: Impossible - Dead Reckoning Part One",
            "year": 2023,
            "price": "$5.99",
            "duration": "163 min",
            "rating": "7.8/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
            "description": "Ethan Hunt and his IMF team must track down a terrifying new weapon.",
            "genre": ["Action", "Adventure", "Thriller"],
            "type": "movie"
        },
        {
            "id": 19,
            "title": "Guardians of the Galaxy Vol. 3",
            "year": 2023,
            "price": "$4.99",
            "duration": "150 min",
            "rating": "8.1/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
            "description": "The Guardians must defend the universe and protect one of their own.",
            "genre": ["Action", "Adventure", "Comedy", "Sci-Fi"],
            "type": "movie"
        },
        {
            "id": 20,
            "title": "Spider-Man: Across the Spider-Verse",
            "year": 2023,
            "price": "$4.99",
            "duration": "140 min",
            "rating": "8.7/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
            "description": "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.",
            "genre": ["Animation", "Action", "Adventure", "Sci-Fi"],
            "type": "movie"
        }
    ],
    "tv_shows": [
        {
            "id": 21,
            "title": "Stranger Things",
            "year": 2016,
            "price": "$4.99",
            "duration": "4 Seasons",
            "rating": "8.7/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
            "description": "A group of kids face supernatural forces in their small town.",
            "genre": ["Drama", "Fantasy", "Horror", "Sci-Fi"],
            "type": "tv"
        },
        {
            "id": 22,
            "title": "The Mandalorian",
            "year": 2019,
            "price": "$4.99",
            "duration": "3 Seasons",
            "rating": "8.8/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg",
            "description": "A lone bounty hunter in the outer reaches of the galaxy.",
            "genre": ["Action", "Adventure", "Fantasy", "Sci-Fi"],
            "type": "tv"
        },
        {
            "id": 23,
            "title": "Breaking Bad",
            "year": 2008,
            "price": "$3.99",
            "duration": "5 Seasons",
            "rating": "9.5/10",
            "quality": "HD",
            "image": "https://image.tmdb.org/t/p/w300/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
            "description": "A chemistry teacher diagnosed with cancer turns to manufacturing drugs.",
            "genre": ["Crime", "Drama", "Thriller"],
            "type": "tv"
        },
        {
            "id": 24,
            "title": "Game of Thrones",
            "year": 2011,
            "price": "$4.99",
            "duration": "8 Seasons",
            "rating": "9.2/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
            "description": "Nine noble families fight for control over the lands of Westeros.",
            "genre": ["Action", "Adventure", "Drama", "Fantasy"],
            "type": "tv"
        },
        {
            "id": 25,
            "title": "Wednesday",
            "year": 2022,
            "price": "$4.99",
            "duration": "Season 1",
            "rating": "8.5/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
            "description": "Follows Wednesday Addams' years as a student at Nevermore Academy.",
            "genre": ["Comedy", "Fantasy", "Mystery"],
            "type": "tv"
        },
        {
            "id": 26,
            "title": "House of the Dragon",
            "year": 2022,
            "price": "$4.99",
            "duration": "Season 1",
            "rating": "8.9/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
            "description": "The story of House Targaryen set 200 years before the events of Game of Thrones.",
            "genre": ["Action", "Adventure", "Drama"],
            "type": "tv"
        },
        {
            "id": 27,
            "title": "The Last of Us",
            "year": 2023,
            "price": "$5.99",
            "duration": "Season 1",
            "rating": "8.8/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
            "description": "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl.",
            "genre": ["Action", "Adventure", "Drama", "Horror"],
            "type": "tv"
        },
        {
            "id": 28,
            "title": "The Witcher",
            "year": 2019,
            "price": "$4.99",
            "duration": "3 Seasons",
            "rating": "8.2/10",
            "quality": "4K",
            "image": "https://image.tmdb.org/t/p/w300/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg",
            "description": "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny.",
            "genre": ["Action", "Adventure", "Drama", "Fantasy"],
            "type": "tv"
        },
        {
            "id": 29,
            "title": "Friends",
            "year": 1994,
            "price": "$3.99",
            "duration": "10 Seasons",
            "rating": "8.9/10",
            "quality": "HD",
            "image": "https://image.tmdb.org/t/p/w300/f496cm9enuEsZkSPzCwnTESEK5s.jpg",
            "description": "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
            "genre": ["Comedy", "Romance"],
            "type": "tv"
        },
        {
            "id": 30,
            "title": "The Big Bang Theory",
            "year": 2007,
            "price": "$3.99",
            "duration": "12 Seasons",
            "rating": "8.2/10",
            "quality": "HD",
            "image": "https://image.tmdb.org/t/p/w300/ooBGRQBdbGzBxAVfExiO8r7kloA.jpg",
            "description": "A woman who moves into an apartment across the hall from two brilliant but socially awkward physicists.",
            "genre": ["Comedy", "Romance"],
            "type": "tv"
        }
    ],
    "genres": ["Action", "Romance", "Comedy", "Sci-Fi", "Thriller", "Fantasy", "Drama", 
               "Biography", "Crime", "History", "Animation", "Adventure", "Horror", 
               "Mystery", "Family", "Music", "Documentary", "War", "Western", "Sport"]
}

# In-memory storage for reviews
reviews_data = {}

# Helper function to generate user ID
def get_user_id():
    if 'user_id' not in session:
        session['user_id'] = str(uuid.uuid4())
    return session['user_id']

@app.route('/')
def index():
    return render_template('index.html', 
                         movies_data=movies_data,
                         page_title="Movie Review Website")

@app.route('/movies')
def movies():
    return render_template('movies.html',
                         movies_data=movies_data,
                         page_title="Movies")

@app.route('/tvshows')
def tvshows():
    return render_template('tvshows.html',
                         movies_data=movies_data,
                         page_title="TV Shows")

@app.route('/series')
def series():
    # Using movies data for now, can be extended
    return render_template('tvshows.html',  # Reusing TV shows template
                         movies_data=movies_data,
                         page_title="Series")

@app.route('/animation')
def animation():
    # Filter animation content
    animation_data = {
        "top_rated": [m for m in movies_data["top_rated"] if "Animation" in m.get("genre", [])],
        "latest_movies": [m for m in movies_data["latest_movies"] if "Animation" in m.get("genre", [])],
        "genres": ["Animation", "Family", "Adventure", "Comedy", "Fantasy"]
    }
    return render_template('tvshows.html',  # Reusing template
                         movies_data=animation_data,
                         page_title="Animation")

# ... (kode sebelumnya) ...

@app.route('/search_page')
def search_page():
    query = request.args.get('q', '').strip()
    
    if not query:
        return redirect(url_for('index'))
    
    # Combine all movies and TV shows
    all_content = []
    for category in ['top_rated', 'latest_movies', 'tv_shows']:
        all_content.extend(movies_data[category])
    
    results = []
    for item in all_content:
        if query.lower() in item['title'].lower():
            results.append(item)
        elif 'description' in item and query.lower() in item['description'].lower():
            results.append(item)
        elif 'genre' in item:
            for genre in item['genre']:
                if query.lower() in genre.lower():
                    results.append(item)
                    break
    
    # Remove duplicates
    seen_ids = set()
    unique_results = []
    for item in results:
        if item['id'] not in seen_ids:
            seen_ids.add(item['id'])
            unique_results.append(item)
    
    return render_template('search.html',
                         results=unique_results,
                         results_count=len(unique_results),
                         query=query,
                         movies_data=movies_data,
                         page_title=f"Search: {query}")

# ... (kode setelahnya) ...
@app.route('/search_movies')
def search_movies():
    query = request.args.get('q', '').lower().strip()
    results = []
    
    if not query or len(query) < 2:
        return jsonify({"results": [], "query": query, "count": 0})
    
    # Search in all content
    all_content = []
    for category in ['top_rated', 'latest_movies', 'tv_shows']:
        if category in movies_data:
            all_content.extend(movies_data[category])
    
    for item in all_content:
        # Search in title
        if query in item.get('title', '').lower():
            results.append(item)
            continue
        
        # Search in description
        if 'description' in item and query in item['description'].lower():
            results.append(item)
            continue
            
        # Search in genre
        if 'genre' in item:
            for genre in item['genre']:
                if query in genre.lower():
                    results.append(item)
                    break
    
    # Remove duplicates
    unique_results = []
    seen_ids = set()
    for item in results:
        if item['id'] not in seen_ids:
            seen_ids.add(item['id'])
            unique_results.append(item)
    
    return jsonify({
        "results": unique_results[:10],  # Limit to 10 results
        "query": query, 
        "count": len(unique_results)
    })

# ... (kode sebelumnya tetap) ...

@app.route('/api/search')
def api_search():
    query = request.args.get('q', '').lower().strip()
    
    if not query or len(query) < 2:
        return jsonify({"results": [], "query": query, "count": 0})
    
    # Combine all movies and TV shows
    all_content = []
    for category in ['top_rated', 'latest_movies', 'tv_shows']:
        all_content.extend(movies_data[category])
    
    results = []
    for item in all_content:
        # Search in title (case insensitive)
        if query in item['title'].lower():
            results.append(item)
            continue
            
        # Search in description
        if 'description' in item and query in item['description'].lower():
            results.append(item)
            continue
            
        # Search in genres
        if 'genre' in item:
            for genre in item['genre']:
                if query in genre.lower():
                    results.append(item)
                    break
    
    # Remove duplicates by id
    seen_ids = set()
    unique_results = []
    for item in results:
        if item['id'] not in seen_ids:
            seen_ids.add(item['id'])
            unique_results.append(item)
    
    # Limit to 8 results max
    limited_results = unique_results[:8]
    
    return jsonify({
        "results": limited_results,
        "count": len(limited_results),
        "query": query
    })

# ... (kode setelahnya tetap) ...@app.route('/filter')
def filter_movies():
    genre = request.args.get('genre', 'all')
    quality = request.args.get('quality', 'all')
    year = request.args.get('year', 'all')
    rating = request.args.get('rating', 'all')
    price_range = request.args.get('priceRange', 'all')
    sort_by = request.args.get('sortBy', 'rating')
    
    # Combine all content
    all_content = []
    for category in ['top_rated', 'latest_movies', 'tv_shows']:
        if category in movies_data:
            all_content.extend(movies_data[category])
    
    # Apply filters
    filtered_results = all_content
    
    if genre != 'all':
        filtered_results = [m for m in filtered_results if genre in m.get('genre', [])]
    
    if quality != 'all':
        filtered_results = [m for m in filtered_results if quality.lower() in m.get('quality', '').lower()]
    
    if year != 'all':
        filtered_results = [m for m in filtered_results if str(m.get('year', '')) == year]
    
    if rating != 'all':
        if rating == 'high':
            filtered_results = [m for m in filtered_results if float(m.get('rating', '0').split('/')[0]) >= 8.0]
        elif rating == 'medium':
            filtered_results = [m for m in filtered_results if 6.0 <= float(m.get('rating', '0').split('/')[0]) < 8.0]
        elif rating == 'low':
            filtered_results = [m for m in filtered_results if float(m.get('rating', '0').split('/')[0]) < 6.0]
    
    if price_range != 'all':
        max_price = float(price_range)
        filtered_results = [m for m in filtered_results if float(m.get('price', '$0').replace('$', '')) <= max_price]
    
    # Apply sorting
    if sort_by == 'rating':
        filtered_results.sort(key=lambda x: float(x.get('rating', '0').split('/')[0]), reverse=True)
    elif sort_by == 'year':
        filtered_results.sort(key=lambda x: x.get('year', 0), reverse=True)
    elif sort_by == 'title':
        filtered_results.sort(key=lambda x: x.get('title', '').lower())
    elif sort_by == 'price':
        filtered_results.sort(key=lambda x: float(x.get('price', '$0').replace('$', '')))
    
    return jsonify({
        "results": filtered_results,
        "count": len(filtered_results),
        "filters": {
            "genre": genre,
            "quality": quality,
            "year": year,
            "rating": rating,
            "price_range": price_range,
            "sort_by": sort_by
        }
    })

@app.route('/filter_movies')
def filter_movies_api():
    genre = request.args.get('genre', 'all')
    quality = request.args.get('quality', 'all')
    year = request.args.get('year', 'all')
    rating = request.args.get('rating', 'all')
    price_range = request.args.get('priceRange', 'all')
    sort_by = request.args.get('sortBy', 'rating')
    
    # Combine all content
    all_content = []
    for category in ['top_rated', 'latest_movies', 'tv_shows']:
        if category in movies_data:
            all_content.extend(movies_data[category])
    
    # Apply filters
    filtered_results = all_content
    
    if genre != 'all':
        filtered_results = [m for m in filtered_results if genre in m.get('genre', [])]
    
    if quality != 'all':
        quality_lower = quality.lower()
        filtered_results = [m for m in filtered_results if quality_lower in m.get('quality', '').lower()]
    
    if year != 'all':
        filtered_results = [m for m in filtered_results if str(m.get('year', '')) == year]
    
    if rating != 'all':
        if rating == 'high':
            filtered_results = [m for m in filtered_results if float(m.get('rating', '0').split('/')[0]) >= 8.0]
        elif rating == 'medium':
            filtered_results = [m for m in filtered_results if 6.0 <= float(m.get('rating', '0').split('/')[0]) < 8.0]
        elif rating == 'low':
            filtered_results = [m for m in filtered_results if float(m.get('rating', '0').split('/')[0]) < 6.0]
    
    if price_range != 'all':
        try:
            max_price = float(price_range)
            filtered_results = [m for m in filtered_results if float(m.get('price', '$0').replace('$', '')) <= max_price]
        except:
            pass
    
    # Apply sorting
    if sort_by == 'rating':
        filtered_results.sort(key=lambda x: float(x.get('rating', '0').split('/')[0]), reverse=True)
    elif sort_by == 'year':
        filtered_results.sort(key=lambda x: x.get('year', 0), reverse=True)
    elif sort_by == 'title':
        filtered_results.sort(key=lambda x: x.get('title', '').lower())
    elif sort_by == 'price':
        filtered_results.sort(key=lambda x: float(x.get('price', '$0').replace('$', '')))
    
    return jsonify({
        "results": filtered_results,
        "count": len(filtered_results),
        "filters": {
            "genre": genre,
            "quality": quality,
            "year": year,
            "rating": rating,
            "price_range": price_range,
            "sort_by": sort_by
        }
    })

# Route untuk mendapatkan reviews
@app.route('/api/reviews/<int:movie_id>')
def get_reviews(movie_id):
    movie_reviews = reviews_data.get(str(movie_id), [])
    return jsonify({"reviews": movie_reviews, "count": len(movie_reviews)})

# Route untuk menambahkan review
@app.route('/api/reviews/add', methods=['POST'])
def add_review():
    data = request.json
    movie_id = str(data.get('movie_id'))
    rating = data.get('rating')
    comment = data.get('comment')
    
    if not movie_id or not rating or not comment:
        return jsonify({"error": "Missing required fields"}), 400
    
    if movie_id not in reviews_data:
        reviews_data[movie_id] = []
    
    review = {
        "id": str(uuid.uuid4()),
        "user_id": get_user_id(),
        "username": f"User{get_user_id()[:8]}",
        "rating": rating,
        "comment": comment,
        "date": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }
    
    reviews_data[movie_id].append(review)
    
    # Calculate new average rating
    reviews = reviews_data[movie_id]
    avg_rating = sum(r['rating'] for r in reviews) / len(reviews)
    
    return jsonify({
        "success": True,
        "review": review,
        "average_rating": round(avg_rating, 1)
    })

if __name__ == '__main__':
    try:
        app.run(debug=True, host='0.0.0.0', port=5000)
    except OSError:
        app.run(debug=True, host='0.0.0.0', port=5001)