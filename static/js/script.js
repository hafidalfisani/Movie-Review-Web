document.addEventListener('DOMContentLoaded', function() {
    // Initialize variables
    let searchTimeout;
    const searchInput = document.querySelector('.search-input');
    const searchIcon = document.querySelector('.search-icon');
    const searchResults = document.querySelector('.search-results');
    
    // Advanced Filter System
    let currentFilters = {
        genre: 'all',
        quality: 'all',
        year: 'all',
        rating: 'all',
        priceRange: '10',
        sortBy: 'rating'
    };
    
    // Initialize all functionality
    initializeSearch();
    initializeFilters();
    initializeMovieCards();
    initializeNavActiveState();
    
    // Search functionality
    // ... (kode sebelumnya) ...

// Search functionality - SIMPLE VERSION
function initializeSearch() {
    if (!searchInput) return;
    
    // Handle form submission (when user presses Enter)
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = this.value.trim();
            if (query.length >= 2) {
                // Redirect to search page
                window.location.href = `/search_page?q=${encodeURIComponent(query)}`;
            }
        }
    });
    
    // Handle click on search icon (if you have one)
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query.length >= 2) {
                window.location.href = `/search_page?q=${encodeURIComponent(query)}`;
            }
        });
    }
    
    // Real-time search suggestions (optional)
    searchInput.addEventListener('input', function() {
        const query = this.value.trim();
        if (query.length >= 2) {
            showSearchSuggestions(query);
        } else {
            hideSearchResults();
        }
    });
}

// Simple search suggestions
function showSearchSuggestions(query) {
    if (!searchResults) return;
    
    // Show loading
    searchResults.innerHTML = `
        <div class="search-result-item" style="justify-content: center; padding: 15px;">
            <div class="spinner" style="width: 20px; height: 20px; margin-right: 10px;"></div>
            <span>Searching for "${query}"...</span>
        </div>
    `;
    searchResults.style.display = 'block';
    
    // Fetch suggestions
    fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            if (data.results.length === 0) {
                searchResults.innerHTML = `
                    <div class="no-results">
                        <p>No results found for "${query}"</p>
                        <p style="font-size: 12px; margin-top: 5px;">Try pressing Enter for full search</p>
                    </div>
                `;
            } else {
                let html = '';
                data.results.forEach(item => {
                    html += `
                        <div class="search-result-item" onclick="openMovieDetails(${item.id})">
                            <img src="${item.image}" 
                                 alt="${item.title}" 
                                 class="search-result-image"
                                 onerror="this.src='https://via.placeholder.com/50x70/2c3e50/ffffff?text=No+Image'">
                            <div class="search-result-info">
                                <div class="search-result-title">
                                    ${item.title}
                                </div>
                                <div class="search-result-details">
                                    <span><i class="fas fa-calendar-alt"></i> ${item.year}</span>
                                    <span style="margin-left: 10px;"><i class="fas fa-tag"></i> ${item.price}</span>
                                </div>
                                <div class="search-result-details">
                                    ${item.type === 'tv' ? '<span style="color: #4a9eff; font-size: 11px;">TV Show</span>' : '<span style="color: #2ecc71; font-size: 11px;">Movie</span>'}
                                </div>
                            </div>
                        </div>
                    `;
                });
                
                // Add "View all results" link
                html += `
                    <div class="search-result-item" style="justify-content: center; background-color: rgba(74, 158, 255, 0.1);" 
                         onclick="window.location.href='/search_page?q=${encodeURIComponent(query)}'">
                        <i class="fas fa-external-link-alt" style="margin-right: 8px;"></i>
                        View all ${data.count} results for "${query}"
                    </div>
                `;
                
                searchResults.innerHTML = html;
            }
        })
        .catch(error => {
            console.error('Search error:', error);
            searchResults.innerHTML = `
                <div class="no-results">
                    <p>Search temporarily unavailable</p>
                    <p style="font-size: 12px; margin-top: 5px;">Try pressing Enter instead</p>
                </div>
            `;
        });
}

// ... (kode setelahnya) ..... (kode setelahnya tetap) ... 
    // Initialize filters
    function initializeFilters() {
        // Genre filter
        document.querySelectorAll('.genre-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const genre = this.dataset.genre || 'all';
                
                // Update active state
                document.querySelectorAll('.genre-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Update filter
                currentFilters.genre = genre;
                applyFilters();
            });
        });
        
        // Quality filter
        document.querySelectorAll('[data-quality]').forEach(btn => {
            btn.addEventListener('click', function() {
                const quality = this.dataset.quality || 'all';
                updateFilterActiveState('[data-quality]', this);
                currentFilters.quality = quality;
                applyFilters();
            });
        });
        
        // Rating filter
        document.querySelectorAll('[data-rating]').forEach(btn => {
            btn.addEventListener('click', function() {
                const rating = this.dataset.rating || 'all';
                updateFilterActiveState('[data-rating]', this);
                currentFilters.rating = rating;
                applyFilters();
            });
        });
        
        // Sort options
        document.querySelectorAll('[data-sort]').forEach(btn => {
            btn.addEventListener('click', function() {
                const sortBy = this.dataset.sort || 'rating';
                updateFilterActiveState('[data-sort]', this);
                currentFilters.sortBy = sortBy;
                applyFilters();
            });
        });
        
        // Price range slider
        const priceSlider = document.querySelector('.price-slider');
        if (priceSlider) {
            priceSlider.addEventListener('input', function() {
                currentFilters.priceRange = this.value;
                document.querySelector('.price-value').textContent = `$${this.value}`;
                applyFilters();
            });
        }
        
        // Reset filters
        const resetBtn = document.getElementById('resetFilters');
        if (resetBtn) {
            resetBtn.addEventListener('click', function() {
                resetAllFilters();
            });
        }
        
        // Quick actions
        document.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.dataset.action;
                performQuickAction(action);
            });
        });
    }
    
    // Update filter active state
    function updateFilterActiveState(selector, activeElement) {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.remove('active');
        });
        activeElement.classList.add('active');
    }
    
    // Apply filters
    function applyFilters() {
        showLoading(true);
        
        // Build query string
        const params = new URLSearchParams();
        Object.keys(currentFilters).forEach(key => {
            if (currentFilters[key] && currentFilters[key] !== 'all') {
                params.append(key, currentFilters[key]);
            }
        });
        
        // Fetch filtered results
        fetch(`/filter?${params.toString()}`)
            .then(response => response.json())
            .then(data => {
                updateFilteredResults(data.results);
                updateFilterStats(data.count);
                updateActiveFiltersDisplay();
                showLoading(false);
                showNotification(`Showing ${data.count} results`, 'info');
            })
            .catch(error => {
                console.error('Filter error:', error);
                showNotification('Error applying filters', 'error');
                showLoading(false);
            });
    }
    
    // Update filtered results
    function updateFilteredResults(results) {
        const movieGrid = document.querySelector('.movie-grid');
        if (!movieGrid) return;
        
        if (results.length === 0) {
            movieGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <i class="fas fa-film empty-state-icon"></i>
                    <h3 class="empty-state-title">No movies found</h3>
                    <p class="empty-state-description">Try adjusting your filters or search for something else</p>
                    <button class="filter-reset" onclick="resetAllFilters()">
                        <i class="fas fa-redo"></i> Reset Filters
                    </button>
                </div>
            `;
            return;
        }
        
        let html = '';
        results.forEach(item => {
            const qualityClass = getQualityClass(item.quality);
            const durationInfo = item.duration || 'N/A';
            
            html += `
                <div class="movie-card" data-id="${item.id}">
                    <div class="movie-image">
                        <img src="${item.image}" alt="${item.title}" class="movie-poster"
                             loading="lazy"
                             onerror="this.src='https://via.placeholder.com/300x450/2c3e50/ffffff?text=No+Image'">
                        ${getBadges(item)}
                    </div>
                    <div class="movie-info">
                        <h3 class="movie-title">${item.title}</h3>
                        <p class="movie-details">
                            <i class="fas fa-calendar-alt"></i> ${item.year} · 
                            <i class="fas fa-clock"></i> ${durationInfo} ·
                            <i class="fas fa-tag"></i> ${item.price}
                        </p>
                        <div class="movie-details-enhanced">
                            <span class="movie-rating">
                                <i class="fas fa-star"></i> ${item.rating || 'N/A'}
                            </span>
                            <span class="movie-quality ${qualityClass}">
                                <i class="fas fa-hd"></i> ${item.quality || 'HD'}
                            </span>
                        </div>
                        <p class="movie-description">
                            ${item.description ? (item.description.length > 80 ? item.description.substring(0, 80) + '...' : item.description) : 'No description available.'}
                        </p>
                        <div class="movie-genres">
                            ${item.genre ? item.genre.map(g => `<span class="genre-tag">${g}</span>`).join(' ') : ''}
                        </div>
                        <div class="watch-options">
                            <button class="watch-option-btn watch-trailer">
                                <i class="fas fa-play-circle"></i> Trailer
                            </button>
                            <button class="watch-option-btn watch-rent">
                                <i class="fas fa-shopping-cart"></i> Rent
                            </button>
                            <button class="watch-option-btn watch-buy">
                                <i class="fas fa-credit-card"></i> Buy
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        movieGrid.innerHTML = html;
        initializeMovieCards();
    }
    
    // Update filter stats
    function updateFilterStats(count) {
        const statsElement = document.querySelector('.filter-stats');
        if (statsElement) {
            statsElement.textContent = `Showing ${count} items`;
        }
    }
    
    // Update active filters display
    function updateActiveFiltersDisplay() {
        const filterTagsContainer = document.querySelector('.filter-tags-container');
        if (!filterTagsContainer) return;
        
        let tagsHtml = '';
        let hasActiveFilters = false;
        
        Object.keys(currentFilters).forEach(key => {
            if (currentFilters[key] && currentFilters[key] !== 'all' && currentFilters[key] !== '10') {
                hasActiveFilters = true;
                const label = getFilterLabel(key, currentFilters[key]);
                tagsHtml += `
                    <span class="filter-tag">
                        ${label}
                        <button class="filter-tag-remove" onclick="removeFilter('${key}')">
                            <i class="fas fa-times"></i>
                        </button>
                    </span>
                `;
            }
        });
        
        filterTagsContainer.innerHTML = hasActiveFilters ? 
            `<div class="filter-tags">${tagsHtml}</div>` : 
            '<span style="color: #b0b8d0; font-size: 14px;">No active filters</span>';
    }
    
    // Get filter label
    function getFilterLabel(key, value) {
        const labels = {
            'genre': 'Genre',
            'quality': 'Quality',
            'year': 'Year',
            'rating': 'Rating',
            'priceRange': 'Max Price',
            'sortBy': 'Sort By'
        };
        
        const valueLabels = {
            'high': 'High (8+)',
            'medium': 'Medium (6-8)',
            'low': 'Low (<6)',
            '4k': '4K',
            'hd': 'HD',
            'sd': 'SD',
            'rating': 'By Rating',
            'year': 'By Year',
            'title': 'By Title',
            'price': 'By Price'
        };
        
        const displayValue = valueLabels[value] || (key === 'priceRange' ? `$${value}` : value);
        return `${labels[key] || key}: ${displayValue}`;
    }
    
    // Remove specific filter
    window.removeFilter = function(key) {
        currentFilters[key] = key === 'priceRange' ? '10' : 'all';
        
        // Update UI
        if (key === 'priceRange') {
            const priceSlider = document.querySelector('.price-slider');
            if (priceSlider) {
                priceSlider.value = '10';
                document.querySelector('.price-value').textContent = '$10';
            }
        } else {
            document.querySelectorAll(`[data-${key}]`).forEach(el => {
                el.classList.remove('active');
                if (el.dataset[key] === (key === 'sortBy' ? 'rating' : 'all')) {
                    el.classList.add('active');
                }
            });
        }
        
        applyFilters();
        showNotification(`Filter removed: ${key}`, 'info');
    };
    
    // Reset all filters
    window.resetAllFilters = function() {
        currentFilters = {
            genre: 'all',
            quality: 'all',
            year: 'all',
            rating: 'all',
            priceRange: '10',
            sortBy: 'rating'
        };
        
        // Reset UI
        document.querySelectorAll('.filter-btn.active, .sort-btn.active').forEach(el => {
            el.classList.remove('active');
        });
        
        // Activate "All" buttons
        document.querySelectorAll('[data-genre="all"], [data-quality="all"], [data-rating="all"]').forEach(el => {
            el.classList.add('active');
        });
        
        // Reset sort button
        const sortRatingBtn = document.querySelector('[data-sort="rating"]');
        if (sortRatingBtn) sortRatingBtn.classList.add('active');
        
        // Reset price slider
        const priceSlider = document.querySelector('.price-slider');
        if (priceSlider) {
            priceSlider.value = '10';
            document.querySelector('.price-value').textContent = '$10';
        }
        
        applyFilters();
        showNotification('All filters have been reset', 'success');
    };
    
    // Get quality class
    function getQualityClass(quality) {
        if (!quality) return '';
        const q = quality.toLowerCase();
        if (q.includes('4k')) return 'quality-4k';
        if (q.includes('hd')) return 'quality-hd';
        return 'quality-sd';
    }
    
    // Get quality badge
    function getQualityBadge(quality) {
        const qualityClass = getQualityClass(quality);
        return `<span class="quality-badge ${qualityClass}">${quality}</span>`;
    }
    
    // Get rating badge
    function getRatingBadge(rating) {
        if (!rating) return '';
        const score = parseFloat(rating.split('/')[0]);
        if (score >= 8.0) return '<span class="badge badge-award">Top Rated</span>';
        if (score >= 7.0) return '<span class="badge badge-trending">Trending</span>';
        if (score >= 6.0) return '<span class="badge badge-new">New</span>';
        return '';
    }
    
    // Get badges for movie
    function getBadges(item) {
        const badges = [];
        const year = item.year;
        const currentYear = new Date().getFullYear();
        
        if (year === currentYear) {
            badges.push('<span class="badge badge-new"><i class="fas fa-bolt"></i> New</span>');
        }
        
        if (item.rating) {
            const score = parseFloat(item.rating.split('/')[0]);
            if (score >= 8.5) {
                badges.push('<span class="badge badge-award"><i class="fas fa-trophy"></i> Award</span>');
            } else if (score >= 7.5) {
                badges.push('<span class="badge badge-trending"><i class="fas fa-fire"></i> Hot</span>');
            }
        }
        
        return badges.join('');
    }
    
    // Show loading state
    function showLoading(show) {
        const loadingElement = document.querySelector('.filter-loading');
        if (loadingElement) {
            loadingElement.style.display = show ? 'block' : 'none';
        }
    }
    
    // Perform quick action
    function performQuickAction(action) {
        switch(action) {
            case 'trending':
                currentFilters.rating = 'high';
                currentFilters.sortBy = 'rating';
                updateFilterActiveState('[data-rating]', document.querySelector('[data-rating="high"]'));
                updateFilterActiveState('[data-sort]', document.querySelector('[data-sort="rating"]'));
                applyFilters();
                showNotification('Showing trending content', 'info');
                break;
                
            case 'new':
                // For new releases, we'll filter by current year
                const currentYear = new Date().getFullYear();
                currentFilters.year = currentYear.toString();
                // Since we don't have year filter UI, we'll just apply
                applyFilters();
                showNotification('Showing new releases', 'info');
                break;
                
            case 'cheap':
                currentFilters.priceRange = '5';
                const priceSlider = document.querySelector('.price-slider');
                if (priceSlider) {
                    priceSlider.value = '5';
                    document.querySelector('.price-value').textContent = '$5';
                }
                applyFilters();
                showNotification('Showing affordable options', 'info');
                break;
                
            case '4k':
                currentFilters.quality = '4k';
                updateFilterActiveState('[data-quality]', document.querySelector('[data-quality="4k"]'));
                applyFilters();
                showNotification('Showing 4K content', 'info');
                break;
        }
    }
    
    // Initialize movie cards
    function initializeMovieCards() {
        document.querySelectorAll('.movie-card').forEach(card => {
            card.addEventListener('click', function(e) {
                // Don't open modal if clicking on buttons inside
                if (e.target.closest('.watch-option-btn')) {
                    return;
                }
                const movieId = this.dataset.id;
                openMovieDetails(parseInt(movieId));
            });
            
            // Initialize button events for this card
            const trailerBtn = card.querySelector('.watch-trailer');
            const rentBtn = card.querySelector('.watch-rent');
            const buyBtn = card.querySelector('.watch-buy');
            
            if (trailerBtn) {
                trailerBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const movieId = card.dataset.id;
                    playTrailer(parseInt(movieId));
                });
            }
            
            if (rentBtn) {
                rentBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const movieId = card.dataset.id;
                    rentMovie(parseInt(movieId));
                });
            }
            
            if (buyBtn) {
                buyBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const movieId = card.dataset.id;
                    buyMovie(parseInt(movieId));
                });
            }
        });
    }
    
    // Movie details modal
    window.openMovieDetails = function(id) {
        // Combine all content from different categories
        const allContent = [];
        const categories = ['top_rated', 'latest_movies', 'tv_shows'];
        
        categories.forEach(category => {
            if (window.moviesData && window.moviesData[category]) {
                allContent.push(...window.moviesData[category]);
            }
        });
        
        // Add hardcoded TV shows
        allContent.push(
            {
                id: 14,
                title: "Wednesday",
                year: 2022,
                price: "$4.99",
                duration: "Season 1",
                rating: "8.5/10",
                quality: "4K",
                image: "https://image.tmdb.org/t/p/w300/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
                description: "Follows Wednesday Addams' years as a student at Nevermore Academy.",
                genre: ["Comedy", "Fantasy", "Mystery"]
            },
            {
                id: 15,
                title: "House of the Dragon",
                year: 2022,
                price: "$4.99",
                duration: "Season 1",
                rating: "8.9/10",
                quality: "4K",
                image: "https://image.tmdb.org/t/p/w300/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
                description: "The story of House Targaryen set 200 years before the events of Game of Thrones.",
                genre: ["Action", "Adventure", "Drama"]
            }
        );
        
        const movie = allContent.find(m => m.id === id);
        if (!movie) {
            showNotification('Movie details not found', 'error');
            return;
        }
        
        const modal = createMovieModal(movie);
        document.body.appendChild(modal);
        
        // Show modal
        setTimeout(() => {
            modal.style.display = 'flex';
        }, 10);
    };
    
    // Create movie modal
    function createMovieModal(movie) {
        const modal = document.createElement('div');
        modal.className = 'movie-modal';
        modal.innerHTML = `
            <div class="movie-modal-content">
                <div class="movie-modal-header">
                    <h3>${movie.title} (${movie.year})</h3>
                    <button class="modal-close" onclick="closeModal(this)">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="movie-modal-body">
                    <div style="display: grid; grid-template-columns: 300px 1fr; gap: 30px; margin-bottom: 30px;">
                        <div>
                            <img src="${movie.image}" alt="${movie.title}" 
                                 style="width: 100%; border-radius: 10px;"
                                 onerror="this.src='https://via.placeholder.com/300x450/2c3e50/ffffff?text=No+Image'">
                        </div>
                        <div>
                            <h4 style="color: #4a9eff; margin-bottom: 15px;">Details</h4>
                            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px;">
                                <div>
                                    <p style="color: #b0b8d0; font-size: 14px;">Year</p>
                                    <p style="color: white; font-weight: 600;">${movie.year}</p>
                                </div>
                                <div>
                                    <p style="color: #b0b8d0; font-size: 14px;">Duration</p>
                                    <p style="color: white; font-weight: 600;">${movie.duration || 'N/A'}</p>
                                </div>
                                <div>
                                    <p style="color: #b0b8d0; font-size: 14px;">Rating</p>
                                    <p style="color: #f39c12; font-weight: 600;">${movie.rating || 'N/A'}</p>
                                </div>
                                <div>
                                    <p style="color: #b0b8d0; font-size: 14px;">Quality</p>
                                    <p class="${getQualityClass(movie.quality)}" style="display: inline-block; padding: 3px 8px; border-radius: 4px;">
                                        ${movie.quality || 'HD'}
                                    </p>
                                </div>
                            </div>
                            
                            <div style="margin-bottom: 20px;">
                                <p style="color: #b0b8d0; font-size: 14px;">Price</p>
                                <h2 style="color: white; margin: 5px 0;">${movie.price}</h2>
                            </div>
                            
                            <div style="margin-bottom: 20px;">
                                <p style="color: #b0b8d0; font-size: 14px;">Genres</p>
                                <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-top: 5px;">
                                    ${movie.genre ? movie.genre.map(g => `<span class="genre-tag">${g}</span>`).join(' ') : 'N/A'}
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: #4a9eff; margin-bottom: 10px;">Description</h4>
                        <p style="color: #b0b8d0; line-height: 1.6;">${movie.description || 'No description available.'}</p>
                    </div>
                    
                    <div style="display: flex; gap: 15px; justify-content: center;">
                        <button class="watch-option-btn watch-trailer" style="padding: 12px 25px;" onclick="playTrailer(${movie.id})">
                            <i class="fas fa-play-circle"></i> Watch Trailer
                        </button>
                        <button class="watch-option-btn watch-rent" style="padding: 12px 25px;" onclick="rentMovie(${movie.id})">
                            <i class="fas fa-shopping-cart"></i> Rent Now
                        </button>
                        <button class="watch-option-btn watch-buy" style="padding: 12px 25px;" onclick="buyMovie(${movie.id})">
                            <i class="fas fa-credit-card"></i> Buy Now
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.remove();
            }
        });
        
        return modal;
    }
    
    // Close modal
    window.closeModal = function(btn) {
        const modal = btn.closest('.movie-modal');
        if (modal) {
            modal.style.display = 'none';
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    };
    
    // Play trailer
    window.playTrailer = function(id) {
        showNotification('Playing trailer...', 'info');
        setTimeout(() => {
            showNotification('Trailer is now playing!', 'success');
        }, 1000);
    };
    
    // Rent movie
    window.rentMovie = function(id) {
        const allContent = [];
        const categories = ['top_rated', 'latest_movies', 'tv_shows'];
        
        categories.forEach(category => {
            if (window.moviesData && window.moviesData[category]) {
                allContent.push(...window.moviesData[category]);
            }
        });
        
        // Add hardcoded TV shows
        allContent.push(
            {
                id: 14,
                title: "Wednesday",
                price: "$4.99"
            },
            {
                id: 15,
                title: "House of the Dragon",
                price: "$4.99"
            }
        );
        
        const movie = allContent.find(m => m.id === id);
        if (movie) {
            showNotification(`Renting "${movie.title}" for ${movie.price}...`, 'info');
            setTimeout(() => {
                showNotification(`Successfully rented "${movie.title}"! Enjoy for 48 hours!`, 'success');
            }, 1500);
        } else {
            showNotification('Movie not found', 'error');
        }
    };
    
    // Buy movie
    window.buyMovie = function(id) {
        const allContent = [];
        const categories = ['top_rated', 'latest_movies', 'tv_shows'];
        
        categories.forEach(category => {
            if (window.moviesData && window.moviesData[category]) {
                allContent.push(...window.moviesData[category]);
            }
        });
        
        // Add hardcoded TV shows
        allContent.push(
            {
                id: 14,
                title: "Wednesday",
                price: "$4.99"
            },
            {
                id: 15,
                title: "House of the Dragon",
                price: "$4.99"
            }
        );
        
        const movie = allContent.find(m => m.id === id);
        if (movie) {
            const price = parseFloat(movie.price.replace('$', ''));
            const buyPrice = price * 3; // Buying is 3x rental price
            
            showNotification(`Buying "${movie.title}" for $${buyPrice.toFixed(2)}...`, 'info');
            setTimeout(() => {
                showNotification(`Successfully purchased "${movie.title}" for $${buyPrice.toFixed(2)}!`, 'success');
            }, 1500);
        } else {
            showNotification('Movie not found', 'error');
        }
    };
    
    // Watch button functionality
    document.querySelectorAll('.watch-button').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Button animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            const buttonText = this.textContent.trim();
            const category = buttonText.includes('TV') ? 'TV Show' : 
                           buttonText.includes('Movie') ? 'Movie' :
                           buttonText.includes('Series') ? 'Series' :
                           buttonText.includes('Animation') ? 'Animation' : 'Content';
            
            // Show watch options modal
            showWatchOptions(category);
        });
    });
    
    // Show watch options
    function showWatchOptions(category) {
        const modal = document.createElement('div');
        modal.className = 'movie-modal';
        modal.innerHTML = `
            <div class="movie-modal-content" style="max-width: 500px;">
                <div class="movie-modal-header">
                    <h3>Watch Options</h3>
                    <button class="modal-close" onclick="closeModal(this)">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="movie-modal-body">
                    <div style="text-align: center; margin-bottom: 30px;">
                        <i class="fas fa-play-circle" style="font-size: 48px; color: #4a9eff; margin-bottom: 20px;"></i>
                        <h4 style="color: white; margin-bottom: 10px;">How would you like to watch?</h4>
                        <p style="color: #b0b8d0;">Choose your preferred watching option</p>
                    </div>
                    
                    <div style="display: flex; flex-direction: column; gap: 15px;">
                        <button class="watch-option-btn" style="justify-content: flex-start; padding: 15px; text-align: left;" onclick="startRandomPlayback('${category}', 'trailer')">
                            <div style="display: flex; align-items: center; gap: 15px;">
                                <i class="fas fa-film" style="font-size: 24px;"></i>
                                <div>
                                    <div style="font-weight: 600; color: white;">Watch Trailer</div>
                                    <div style="font-size: 12px; color: #b0b8d0;">Preview a random ${category}</div>
                                </div>
                            </div>
                        </button>
                        
                        <button class="watch-option-btn" style="justify-content: flex-start; padding: 15px; text-align: left;" onclick="startRandomPlayback('${category}', 'rent')">
                            <div style="display: flex; align-items: center; gap: 15px;">
                                <i class="fas fa-shopping-cart" style="font-size: 24px;"></i>
                                <div>
                                    <div style="font-weight: 600; color: white;">Rent Random ${category}</div>
                                    <div style="font-size: 12px; color: #b0b8d0;">Rent a random ${category} for 48 hours</div>
                                </div>
                            </div>
                        </button>
                        
                        <button class="watch-option-btn" style="justify-content: flex-start; padding: 15px; text-align: left;" onclick="startRandomPlayback('${category}', 'subscribe')">
                            <div style="display: flex; align-items: center; gap: 15px;">
                                <i class="fas fa-crown" style="font-size: 24px;"></i>
                                <div>
                                    <div style="font-weight: 600; color: white;">Subscribe to Premium</div>
                                    <div style="font-size: 12px; color: #b0b8d0;">Unlimited access to all content</div>
                                </div>
                            </div>
                        </button>
                        
                        <button class="watch-option-btn" style="justify-content: flex-start; padding: 15px; text-align: left;" onclick="startRandomPlayback('${category}', 'free')">
                            <div style="display: flex; align-items: center; gap: 15px;">
                                <i class="fas fa-ticket-alt" style="font-size: 24px;"></i>
                                <div>
                                    <div style="font-weight: 600; color: white;">Watch Free with Ads</div>
                                    <div style="font-size: 12px; color: #b0b8d0;">Watch with occasional advertisements</div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        setTimeout(() => {
            modal.style.display = 'flex';
        }, 10);
    }
    
    // Start random playback with options
    window.startRandomPlayback = function(category, type) {
        const messages = {
            'trailer': `🎬 Playing random ${category} trailer...`,
            'rent': `💳 Renting random ${category}...`,
            'subscribe': `👑 Starting premium ${category} playback...`,
            'free': `🎟️ Starting free ${category} with ads...`
        };
        
        const successMessages = {
            'trailer': `✅ Now playing ${category} trailer!`,
            'rent': `✅ Successfully rented ${category}! Enjoy for 48 hours.`,
            'subscribe': `✅ Premium ${category} is now playing!`,
            'free': `✅ ${category} is now playing with ads.`
        };
        
        showNotification(messages[type], 'info');
        
        setTimeout(() => {
            showNotification(successMessages[type], 'success');
            
            // Close modal if open
            const modal = document.querySelector('.movie-modal');
            if (modal) {
                modal.style.display = 'none';
                setTimeout(() => modal.remove(), 300);
            }
        }, 1500);
    };
    
    // Set active navigation
    function initializeNavActiveState() {
        const currentPath = window.location.pathname;
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href === currentPath || 
                (currentPath === '/' && href === '/') ||
                (currentPath === '/movies' && href === '/movies') ||
                (currentPath === '/tvshows' && href === '/tvshows') ||
                (currentPath === '/series' && href === '/series') ||
                (currentPath === '/animation' && href === '/animation')) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
    
    // Notification system
    function showNotification(message, type = 'info') {
        let notification = document.querySelector('.notification');
        
        if (!notification) {
            notification = document.createElement('div');
            notification.className = 'notification';
            document.body.appendChild(notification);
        }
        
        const colors = {
            'success': '#4a9eff',
            'error': '#e74c3c',
            'info': '#4a9eff',
            'warning': '#f39c12'
        };
        
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'info': 'info-circle',
            'warning': 'exclamation-triangle'
        };
        
        notification.style.backgroundColor = colors[type] || colors.info;
        notification.innerHTML = `
            <i class="fas fa-${icons[type] || 'info-circle'}"></i>
            <span style="margin-left: 10px;">${message}</span>
        `;
        notification.style.display = 'block';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
    
    // Ensure moviesData is available globally
    if (typeof window.moviesData === 'undefined') {
        window.moviesData = window.movies_data || {
            top_rated: [],
            latest_movies: [],
            tv_shows: [],
            genres: []
        };
    }
    
    // Apply filters on page load
    applyFilters();
});